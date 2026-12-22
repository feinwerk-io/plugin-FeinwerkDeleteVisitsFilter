<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine;

use Piwik\Date;
use Piwik\Segment;

/**
 * Matomo's segment for a definition as this plugin passes it around: conditions as text, values URL-encoded once.
 *
 * A deletion must match exactly the visits Matomo shows for the same segment. Matomo stores values encoded twice, decodes
 * a definition as a whole and only then splits it into conditions. Encoded once, a ";" or "," in a value (%3B, %2C)
 * became a separator: "title contains 'a;' and country is fr" turned into "title contains 'a' and country is fr" and
 * matched more visits than it says. Encoded twice, like in Matomo's own segments, these characters stay in the value.
 */
final class MatomoSegment
{
    /** A condition: a name, one of Matomo's operators, a value. */
    private const CONDITION = '/^\s*\w+(?:==|!=|<=|>=|=@|!@|=\^|=\$|<|>)/';

    /** Matomo's own rule for ";" and ",": no separator at the end or after a backslash. */
    private const SEPARATOR = '/[;,](?!$)(?<!\\\\[;,])/';

    /**
     * @param int[] $idSites
     * @throws \LengthException when Matomo would cut the definition off (and drop, for example, a last exclusion)
     * @throws \Exception when Matomo refuses the segment
     */
    public static function create(string $definition, array $idSites, ?Date $start = null, ?Date $end = null): Segment
    {
        $definition = self::forMatomo($definition);
        if (strlen($definition) > Segment::SEGMENT_TRUNCATE_LIMIT) {
            throw new \LengthException(
                'The segment is longer than ' . Segment::SEGMENT_TRUNCATE_LIMIT . ' characters; Matomo would truncate it.'
            );
        }

        return new Segment($definition, $idSites, $start, $end);
    }

    private static function forMatomo(string $definition): string
    {
        foreach (preg_split(self::SEPARATOR, $definition) ?: [] as $condition) {
            if (!preg_match(self::CONDITION, $condition)) {
                return $definition; // encoded as a whole: Matomo reads that by itself
            }
        }

        // the characters that separate conditions, and the backslash that escapes them; twice encoded ones (%253B) stay
        $definition = (string) preg_replace('/%(3B|2C|5C)/i', '%25$1', $definition);

        // White space at the end (a "+" reads as a space), which Matomo would cut off: "Test " matched "Testimonials" too.
        return (string) preg_replace_callback(
            '/(?:\+|%(?:20|0[09ABD]))+$/i',
            static fn(array $end): string => strtr($end[0], ['+' => '%2B', '%' => '%25']),
            $definition
        );
    }
}
