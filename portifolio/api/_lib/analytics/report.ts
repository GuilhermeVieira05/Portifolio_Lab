import { CONTACT_TARGETS, statsKey, visitorsKey } from "./events.js";
import type { RedisRest } from "./redis.js";

export type Ranked = { key: string; count: number };
export type AnalyticsReport = {
  configured: true;
  days: { date: string; views: number; visitors: number; clicks: number }[];
  totals: { views: number; visitors: number; clicks: number; contacts: number };
  pages: Ranked[];
  clicks: Ranked[];
  clickPlaces: Ranked[];
  referrers: Ranked[];
  countries: Ranked[];
  devices: Ranked[];
};

/** Lista de datas (YYYY-MM-DD, UTC) dos últimos `count` dias terminando em `end`, em ordem crescente. */
export function lastDays(count: number, end: Date): string[] {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(end);
    d.setUTCDate(d.getUTCDate() - (count - 1 - i));
    return d.toISOString().slice(0, 10);
  });
}

/** HGETALL do Upstash volta como lista plana [campo, valor, ...]. */
function toMap(flat: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (!Array.isArray(flat)) return out;
  for (let i = 0; i + 1 < flat.length; i += 2) out[String(flat[i])] = Number(flat[i + 1]) || 0;
  return out;
}

const rank = (counts: Map<string, number>): Ranked[] =>
  [...counts].map(([key, count]) => ({ key, count })).sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));

/** Junta os hashes diários (já lidos) no relatório final. Função pura, fácil de testar. */
export function aggregate(dates: string[], hashes: Record<string, number>[], dailyVisitors: number[], totalVisitors: number): AnalyticsReport {
  const groups: Record<string, Map<string, number>> = { p: new Map(), c: new Map(), cf: new Map(), r: new Map(), k: new Map(), d: new Map() };
  const days = dates.map((date, i) => {
    let clicks = 0;
    for (const [field, value] of Object.entries(hashes[i])) {
      const [prefix, ...rest] = field.split(":");
      const name = rest.join(":");
      if (prefix === "c") clicks += value;
      groups[prefix]?.set(name, (groups[prefix].get(name) ?? 0) + value);
    }
    return { date, views: hashes[i].v ?? 0, visitors: dailyVisitors[i] ?? 0, clicks };
  });
  const clicks = rank(groups.c);
  return {
    configured: true,
    days,
    totals: {
      views: days.reduce((s, d) => s + d.views, 0),
      visitors: totalVisitors,
      clicks: clicks.reduce((s, c) => s + c.count, 0),
      contacts: clicks.filter((c) => (CONTACT_TARGETS as readonly string[]).includes(c.key)).reduce((s, c) => s + c.count, 0),
    },
    pages: rank(groups.p),
    clicks,
    clickPlaces: rank(groups.cf),
    referrers: rank(groups.r),
    countries: rank(groups.k),
    devices: rank(groups.d),
  };
}

export async function loadReport(redis: RedisRest, count: number, end = new Date()): Promise<AnalyticsReport> {
  const dates = lastDays(count, end);
  const results = await redis.pipeline([
    ...dates.map((d) => ["HGETALL", statsKey(d)]),
    ...dates.map((d) => ["PFCOUNT", visitorsKey(d)]),
    ["PFCOUNT", ...dates.map(visitorsKey)],
  ]);
  const n = dates.length;
  return aggregate(
    dates,
    results.slice(0, n).map(toMap),
    results.slice(n, 2 * n).map(Number),
    Number(results[2 * n]) || 0
  );
}
