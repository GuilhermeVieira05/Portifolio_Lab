import { createHash } from "node:crypto";

export const PAGES = ["/", "/sobre", "/habilidades", "/projetos", "/contato"] as const;
export const CLICK_TARGETS = ["whatsapp", "email", "linkedin", "github", "curriculo", "externo"] as const;
/** Destinos que contam como "pessoa querendo falar comigo". */
export const CONTACT_TARGETS = ["whatsapp", "email", "linkedin"] as const;

export const RETENTION_SECONDS = 60 * 60 * 24 * 400;

export type TrackEvent =
  | { type: "view"; path: string; referrer: string; country: string; device: string; visitor: string }
  | { type: "click"; target: string; from: string; path: string; country: string; device: string };

const BOT_RE = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|headless|lighthouse|monitor|curl|wget/i;

export function isBot(userAgent: string): boolean {
  return !userAgent || BOT_RE.test(userAgent);
}

export function deviceOf(userAgent: string): "mobile" | "tablet" | "desktop" {
  if (/ipad|tablet/i.test(userAgent)) return "tablet";
  if (/mobi|iphone|android/i.test(userAgent)) return "mobile";
  return "desktop";
}

const isOneOf = <T extends readonly string[]>(list: T, v: unknown): v is T[number] =>
  typeof v === "string" && (list as readonly string[]).includes(v);

export function referrerHost(raw: unknown, ownHost: string): string {
  if (typeof raw !== "string" || !raw) return "direto";
  try {
    const host = new URL(raw).hostname.replace(/^www\./, "").slice(0, 60);
    return !host || host === ownHost.replace(/^www\./, "") ? "direto" : host;
  } catch {
    return "direto";
  }
}

/** Visitante anônimo por dia: hash com sal que muda diariamente, sem cookie e sem guardar IP. */
export function visitorId(ip: string, userAgent: string, day: string, secret: string): string {
  return createHash("sha256").update(`${secret}|${day}|${ip}|${userAgent}`).digest("hex").slice(0, 24);
}

type Context = { userAgent: string; ip: string; country: string; host: string; secret: string; day: string };

/** Valida o corpo vindo do navegador; devolve null para qualquer coisa fora do esperado. */
export function parseEvent(body: unknown, ctx: Context): TrackEvent | null {
  if (!body || typeof body !== "object" || isBot(ctx.userAgent)) return null;
  const b = body as Record<string, unknown>;
  const path = isOneOf(PAGES, b.path) ? b.path : "outras";
  const country = /^[A-Z]{2}$/.test(ctx.country) ? ctx.country : "??";
  const device = deviceOf(ctx.userAgent);

  if (b.type === "view") {
    return {
      type: "view",
      path,
      referrer: referrerHost(b.referrer, ctx.host),
      country,
      device,
      visitor: visitorId(ctx.ip, ctx.userAgent, ctx.day, ctx.secret),
    };
  }
  if (b.type === "click" && isOneOf(CLICK_TARGETS, b.target)) {
    const from = typeof b.from === "string" && /^[a-z0-9-]{1,24}$/.test(b.from) ? b.from : "pagina";
    return { type: "click", target: b.target, from, path, country, device };
  }
  return null;
}

export const dayKey = (d: Date) => d.toISOString().slice(0, 10);
export const statsKey = (day: string) => `stats:${day}`;
export const visitorsKey = (day: string) => `uv:${day}`;

/** Comandos Redis de um evento: contadores num hash por dia + HyperLogLog de visitantes. */
export function buildCommands(event: TrackEvent, day: string): (string | number)[][] {
  const key = statsKey(day);
  const incr = (field: string) => ["HINCRBY", key, field, 1];
  const cmds: (string | number)[][] =
    event.type === "view"
      ? [incr("v"), incr(`p:${event.path}`), incr(`r:${event.referrer}`), incr(`k:${event.country}`), incr(`d:${event.device}`), ["PFADD", visitorsKey(day), event.visitor], ["EXPIRE", visitorsKey(day), RETENTION_SECONDS]]
      : [incr(`c:${event.target}`), incr(`cf:${event.target}@${event.from}`)];
  cmds.push(["EXPIRE", key, RETENTION_SECONDS]);
  return cmds;
}
