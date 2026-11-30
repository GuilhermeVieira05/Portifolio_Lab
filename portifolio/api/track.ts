import type { VercelRequest, VercelResponse } from "@vercel/node";
import { RedisRest } from "./_lib/analytics/redis.js";
import { buildCommands, dayKey, parseEvent } from "./_lib/analytics/events.js";

const header = (req: VercelRequest, name: string) => {
  const v = req.headers[name];
  return (Array.isArray(v) ? v[0] : v) ?? "";
};

/** Recebe visitas e cliques do site público. Nunca falha para o visitante. */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.status(405).end();
    return;
  }
  try {
    const redis = RedisRest.fromEnv();
    if (!redis) {
      res.status(204).end();
      return;
    }
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const day = dayKey(new Date());
    const event = parseEvent(body, {
      userAgent: header(req, "user-agent"),
      ip: header(req, "x-forwarded-for").split(",")[0].trim() || "unknown",
      country: header(req, "x-vercel-ip-country"),
      host: header(req, "host"),
      secret: process.env.ADMIN_JWT_SECRET ?? "analytics",
      day,
    });
    if (event) await redis.pipeline(buildCommands(event, day));
  } catch (error) {
    console.error("track failed", error);
  }
  res.status(204).end();
}
