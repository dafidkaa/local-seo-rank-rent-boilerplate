import { siteConfig } from "@/site.config";
import { htmlLang } from "./site";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
type Day = (typeof DAYS)[number];

export type DayHours = { day: Day; opens: string; closes: string } | { day: Day; closed: true };

const RANGE = /^(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})$/;

export function parseHours(): DayHours[] {
  const hours = siteConfig.business.hours as Record<string, string>;
  return DAYS.filter((day) => day in hours).map((day) => {
    const m = RANGE.exec(hours[day].trim());
    if (!m) return { day, closed: true as const };
    const pad = (h: string) => h.padStart(2, "0");
    return { day, opens: `${pad(m[1])}:${m[2]}`, closes: `${pad(m[3])}:${m[4]}` };
  });
}

const dayLabel = (day: Day, locale: string, width: "long" | "short") =>
  new Intl.DateTimeFormat(htmlLang(locale), { weekday: width, timeZone: "UTC" }).format(
    new Date(Date.UTC(2024, 0, 1 + DAYS.indexOf(day)))
  );

const timeLabel = (hhmm: string, locale: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return new Intl.DateTimeFormat(htmlLang(locale), {
    hour: "numeric",
    minute: m === 0 && htmlLang(locale).startsWith("en") ? undefined : "2-digit",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(2024, 0, 1, h, m)));
};

export function hoursRows(locale: string, closedLabel: string) {
  const parsed = parseHours();
  const rows: Array<{ label: string; text: string }> = [];
  for (let i = 0; i < parsed.length; i++) {
    const entry = parsed[i];
    const text = "closed" in entry ? closedLabel : `${timeLabel(entry.opens, locale)} – ${timeLabel(entry.closes, locale)}`;
    let j = i;
    while (j + 1 < parsed.length) {
      const next = parsed[j + 1];
      const nextText = "closed" in next ? closedLabel : `${timeLabel(next.opens, locale)} – ${timeLabel(next.closes, locale)}`;
      if (nextText !== text) break;
      j++;
    }
    const label =
      j > i
        ? `${dayLabel(entry.day, locale, "short")} – ${dayLabel(parsed[j].day, locale, "short")}`
        : dayLabel(entry.day, locale, "short");
    rows.push({ label, text });
    i = j;
  }
  return rows;
}

export function openingHoursSpecification() {
  const groups = new Map<string, Day[]>();
  for (const entry of parseHours()) {
    if ("closed" in entry) continue;
    const key = `${entry.opens}|${entry.closes}`;
    groups.set(key, [...(groups.get(key) ?? []), entry.day]);
  }
  return [...groups.entries()].map(([key, days]) => {
    const [opens, closes] = key.split("|");
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days.map((d) => `https://schema.org/${d}`),
      opens,
      closes
    };
  });
}
