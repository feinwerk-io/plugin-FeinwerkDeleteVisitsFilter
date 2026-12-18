<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter;

/**
 * The PHP time limit of this request, on hosts that switch functions off (php.ini disable_functions): the plugin has
 * to work there too. In PHP 8 a disabled function does not exist and a call throws \Error, `@` does not help, so every
 * call is checked with function_exists first. Where the limit cannot be raised, callers work within it.
 */
class PhpRuntime
{
    /** The PHP default, assumed when the host also hides the setting (ini_get disabled). */
    public const ASSUMED_LIMIT = 30;

    /** @var callable(string): bool */
    private $exists;

    /**
     * @param callable(string): bool|null $exists function_exists, or a stand-in in tests
     */
    public function __construct(?callable $exists = null)
    {
        $this->exists = $exists ?? 'function_exists';
    }

    /** max_execution_time of this request in seconds (0: none); null when the host hides it. */
    public function timeLimit(): ?int
    {
        if (!$this->has('ini_get')) {
            return null;
        }
        $value = @ini_get('max_execution_time');

        return $value === false ? null : max(0, (int) $value);
    }

    /**
     * Lets this request run at least $seconds more; never lowers no limit (0, the console) or a larger one.
     *
     * @return bool false when the host allows neither set_time_limit nor ini_set: the old limit stays
     */
    public function ensureTimeLimit(int $seconds): bool
    {
        $limit = $this->timeLimit();
        if ($limit === 0 || ($limit !== null && $limit >= $seconds)) {
            return true;
        }

        return $this->setTimeLimit($seconds);
    }

    /** No time limit for this request; false when the host does not allow it. */
    public function removeTimeLimit(): bool
    {
        return $this->timeLimit() === 0 || $this->setTimeLimit(0);
    }

    /**
     * The seconds a call may work: $budget when the limit can be raised to $budget + $reserve (the runner lock's TTL),
     * else half of the limit the host keeps (at least 1), so that PHP never stops a request in the middle of a step.
     */
    public function budgetFor(int $budget, int $reserve): int
    {
        if ($this->ensureTimeLimit($budget + $reserve)) {
            return $budget;
        }

        return self::withinLimit($budget, $this->timeLimit() ?? self::ASSUMED_LIMIT);
    }

    /** Half of a time limit the host keeps, at most $budget, at least 1 second. */
    public static function withinLimit(int $budget, int $limit): int
    {
        return $limit <= 0 ? $budget : max(1, min($budget, intdiv($limit, 2)));
    }

    /** Keep working when the browser goes away; false when the host does not allow it. */
    public function ignoreUserAbort(): bool
    {
        if (!$this->has('ignore_user_abort')) {
            return false;
        }
        try {
            @ignore_user_abort(true);
        } catch (\Throwable $e) {
            return false;
        }

        return true;
    }

    /** Waits $seconds; without sleep() (disabled) it returns at once, the caller just retries sooner. */
    public function sleep(int $seconds): void
    {
        if ($seconds > 0 && $this->has('sleep')) {
            try {
                sleep($seconds);
            } catch (\Throwable $e) {
                // nothing to wait with
            }
        }
    }

    private function setTimeLimit(int $seconds): bool
    {
        // set_time_limit() restarts the clock; ini_set('max_execution_time') does too, at runtime (Matomo uses both)
        if ($this->has('set_time_limit')) {
            try {
                if (@set_time_limit($seconds) !== false) {
                    return true;
                }
            } catch (\Throwable $e) {
                // try ini_set
            }
        }
        if ($this->has('ini_set')) {
            try {
                return @ini_set('max_execution_time', (string) $seconds) !== false;
            } catch (\Throwable $e) {
                return false;
            }
        }

        return false;
    }

    private function has(string $function): bool
    {
        try {
            return (bool) ($this->exists)($function);
        } catch (\Throwable $e) {
            return false;
        }
    }
}
