/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

const IP_CONDITION = /^\s*visitIp\s*(==|!=|>=|<=|>|<)\s*(\d{1,3}(?:\.\d{1,3}){3})\s*$/;

interface IpCondition {
  operator: string;
  address: string;
}

export interface ShortenedIps {
  /** the segment to check with; empty when it would include an address that the segment excludes */
  segment: string;
  /** the first address that Matomo stores in another form, and that form */
  from: string;
  to: string;
  /** whether the segment asks for this one address only */
  single: boolean;
}

/** A condition on a whole IPv4 address; null for others, IPv6 is shortened by other rules. */
function readCondition(condition: string): IpCondition | null {
  const match = IP_CONDITION.exec(condition);
  // Matomo reads no address with a part above 255 or with leading zeros.
  const readable = (part: string) => Number(part) < 256 && String(Number(part)) === part;
  return match && match[2].split('.').every(readable)
    ? { operator: match[1], address: match[2] }
    : null;
}

function shorten(address: string, bytes: number): string {
  return address.split('.').map((part, index) => (index < 4 - bytes ? part : '0')).join('.');
}

function toNumber(address: string): number {
  return address.split('.').reduce((sum, part) => sum * 256 + Number(part), 0);
}

function nextAddress(address: string): string {
  const value = toNumber(address) + 1;
  return [16777216, 65536, 256, 1].map((unit) => Math.floor(value / unit) % 256).join('.');
}

/**
 * The first address a condition asks for, which a shortened address has to reach. None for upper
 * bounds: they match the same shortened addresses as before.
 */
function firstAddress({ operator, address }: IpCondition): string | null {
  if (operator === '>') {
    return address === '255.255.255.255' ? null : nextAddress(address);
  }
  return operator === '==' || operator === '>=' ? address : null;
}

/** Whether the definition names a whole IPv4 address. */
export function namesIpv4(definition: string): boolean {
  return definition.split(/[;,]/).some((condition) => readCondition(condition) !== null);
}

function holds({ operator, address }: IpCondition, stored: number): boolean {
  const difference = stored - toNumber(address);
  switch (operator) {
    case '==': return difference === 0;
    case '!=': return difference !== 0;
    case '>=': return difference >= 0;
    case '<=': return difference <= 0;
    case '>': return difference > 0;
    default: return difference < 0;
  }
}

/**
 * The first IPv4 address of the definition whose shortened form the definition itself matches, but
 * not every address this form stands for. Null when there is none.
 */
export function matchedShortIp(definition: string, bytes: number): string | null {
  const groups = definition.split(';')
    .map((group) => group.split(',').filter((condition) => condition.trim() !== '').map(readCondition))
    .filter((group) => group.length > 0);
  // a condition on something else may hold
  const matches = (address: number) => groups.every(
    (group) => group.some((read) => read === null || holds(read, address)),
  );
  const ipGroups = groups.map(
    (group) => group.filter((read): read is IpCondition => read !== null),
  );
  const addresses = ipGroups.reduce((all, group) => all.concat(group), [])
    .map(({ address }) => address);
  // what matches can change only next to an address the definition names
  const edges = addresses.map(toNumber)
    .reduce((all: number[], value) => all.concat(value - 1, value, value + 1), []);
  return addresses.map((address) => shorten(address, bytes)).find((short) => {
    const first = toNumber(short);
    const last = first + 256 ** bytes - 1;
    const inside = edges.concat(last).filter((value) => value >= first && value <= last);
    return matches(first) && ipGroups.some((group) => {
      const asked = (address: number) => group.some((read) => holds(read, address));
      return asked(first) && !inside.every(asked);
    });
  }) || null;
}

/**
 * The segment with its IPv4 addresses as Matomo stores them when it cuts off this many bytes; null
 * when that changes nothing. A range keeps its bounds and gets the one stored address it misses: a
 * lower bound could reach IPv6 addresses, which Matomo compares byte by byte with IPv4 ones.
 */
export function shortenIps(definition: string, bytes: number): ShortenedIps | null {
  const changed: { from: string; to: string }[] = [];
  const shortenCondition = (condition: string): string[] => {
    const read = readCondition(condition);
    const first = read && firstAddress(read);
    const short = first && shorten(first, bytes);
    if (!read || !first || !short || short === first) {
      return [condition];
    }
    changed.push({ from: first, to: short });
    const stored = `visitIp==${short}`;
    return read.operator === '==' ? [stored] : [stored, `visitIp${read.operator}${read.address}`];
  };
  const segment = definition.split(';').map((group) => group.split(',')
    .reduce((all: string[], condition) => all.concat(shortenCondition(condition)), [])
    // an address that the list then names twice stands there once
    .filter((condition, index, all) => all.indexOf(condition) === index)
    .join(',')).join(';');
  // a range that already got its stored address comes back as it is
  if (!changed.length || segment === definition) {
    return null;
  }

  const conditions = definition.split(/[;,]/).map(readCondition)
    .filter((read): read is IpCondition => read !== null);
  // A shortened address stands for the excluded one, too, so the exclusion would have no effect.
  const excluded = conditions.some(({ operator, address }) => {
    const short = shorten(address, bytes);
    return operator === '!=' && short !== address && changed.some(({ to }) => to === short);
  });
  return {
    segment: excluded ? '' : segment,
    ...changed[0],
    single: conditions.every(({ operator, address }) => operator === '!='
      || (operator === '==' && shorten(address, bytes) === changed[0].to)),
  };
}
