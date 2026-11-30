import type { VercelRequest, VercelResponse } from "@vercel/node";
import { requireAdminSession } from "../_lib/auth/requireAdminSession.js";
import { createAdminAuth, withErrorHandling } from "../_lib/adminRouteHelpers.js";
import { RedisRest } from "../_lib/analytics/redis.js";
import { loadReport } from "../_lib/analytics/report.js";

const ALLOWED_RANGES = [7, 30, 90];

export default withErrorHandling(async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  if (!(await requireAdminSession(req, createAdminAuth()))) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const redis = RedisRest.fromEnv();
  if (!redis) {
    res.status(200).json({ configured: false });
    return;
  }
  const requested = Number(req.query.days);
  const days = ALLOWED_RANGES.includes(requested) ? requested : 30;
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json(await loadReport(redis, days));
});
