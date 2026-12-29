export const PERSIAN_MONTHS = [
  "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
  "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند",
];

const JALALI_BREAKS = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];

const div = (a: number, b: number) => Math.trunc(a / b);
const mod = (a: number, b: number) => a - div(a, b) * b;

function jalCal(jy: number) {
  const gy = jy + 621;
  let leapJ = -14;
  let jp = JALALI_BREAKS[0];
  let jump = 0;
  for (let i = 1; i < JALALI_BREAKS.length; i += 1) {
    const jm = JALALI_BREAKS[i];
    jump = jm - jp;
    if (jy < jm) break;
    leapJ += div(jump, 33) * 8 + div(mod(jump, 33), 4);
    jp = jm;
  }
  let n = jy - jp;
  leapJ += div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
  if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;
  const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
  const march = 20 + leapJ - leapG;
  if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;
  let leap = mod(mod(n + 1, 33) - 1, 4);
  if (leap === -1) leap = 4;
  return { leap, gy, march };
}

function g2d(gy: number, gm: number, gd: number) {
  let d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4) + div(153 * mod(gm + 9, 12) + 2, 5) + gd - 34840408;
  d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
  return d;
}

function d2g(jdn: number) {
  let j = 4 * jdn + 139361631;
  j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
  const i = div(mod(j, 1461), 4) * 5 + 308;
  const gd = div(mod(i, 153), 5) + 1;
  const gm = mod(div(i, 153), 12) + 1;
  const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
  return { gy, gm, gd };
}

function d2j(jdn: number) {
  const gy = d2g(jdn).gy;
  let jy = gy - 621;
  const r = jalCal(jy);
  const jdn1f = g2d(gy, 3, r.march);
  let k = jdn - jdn1f;
  if (k >= 0) {
    if (k <= 185) return { jy, jm: 1 + div(k, 31), jd: mod(k, 31) + 1 };
    k -= 186;
  } else {
    jy -= 1;
    k += 179;
    if (r.leap === 1) k += 1;
  }
  return { jy, jm: 7 + div(k, 30), jd: mod(k, 30) + 1 };
}

export function toJalaali(gy: number, gm: number, gd: number) {
  return d2j(g2d(gy, gm, gd));
}

const tehranDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Tehran",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

function tehranYmd(date: Date): [number, number, number] {
  const parts = tehranDateFormatter.formatToParts(date);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return [value("year"), value("month"), value("day")];
}

const tehranFullDateFormatter = new Intl.DateTimeFormat("fa-IR", {
  timeZone: "Asia/Tehran",
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function fullDatePart(date: Date, type: Intl.DateTimeFormatPartTypes): string {
  return tehranFullDateFormatter.formatToParts(date).find((part) => part.type === type)?.value ?? "";
}

export function persianTodayLabel(date: Date = new Date()): string {
  return `${fullDatePart(date, "weekday")} ${fullDatePart(date, "day")} ${fullDatePart(date, "month")} ${fullDatePart(date, "year")}`;
}

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?(Z|[+-]\d{2}:?\d{2})?)?$/;

export function persianMonthKey(dateValue?: string | Date): number {
  let gy: number, gm: number, gd: number;
  if (typeof dateValue === "string" && dateValue.trim()) {
    const match = ISO_DATE.exec(dateValue.trim());
    if (!match) return 0;
    if (match[7]) {
      const date = new Date(dateValue);
      if (Number.isNaN(date.getTime())) return 0;
      [gy, gm, gd] = tehranYmd(date);
    } else {
      gy = Number(match[1]);
      gm = Number(match[2]);
      gd = Number(match[3]);
    }
  } else if (dateValue instanceof Date) {
    if (Number.isNaN(dateValue.getTime())) return 0;
    [gy, gm, gd] = tehranYmd(dateValue);
  } else {
    [gy, gm, gd] = tehranYmd(new Date());
  }
  const { jy, jm } = toJalaali(gy, gm, gd);
  return jy * 12 + jm;
}

export function monthName(key: number): string {
  return PERSIAN_MONTHS[((((key - 1) % 12) + 12) % 12)];
}

export function monthYear(key: number): number {
  return Math.floor((key - 1) / 12);
}

export function monthKeyLabel(key: number): string {
  return `${monthName(key)} ${monthYear(key).toLocaleString("fa-IR", { useGrouping: false })}`;
}
