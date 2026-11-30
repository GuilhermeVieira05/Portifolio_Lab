import { afterEach, describe, expect, it, vi } from "vitest";
import handler from "./track";

function call(body: unknown, headers: Record<string, string> = {}) {
  const res: any = { statusCode: 0, setHeader: vi.fn(), status(c: number) { this.statusCode = c; return this; }, end: vi.fn() };
  const req: any = { method: "POST", body, headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0)", host: "site.test", "x-vercel-ip-country": "BR", ...headers } };
  return handler(req, res).then(() => res);
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("POST /api/track", () => {
  it("responde 204 sem tocar no Redis quando o Upstash não está configurado", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("KV_REST_API_URL", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const res = await call({ type: "view", path: "/" });
    expect(res.statusCode).toBe(204);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("grava um clique válido no Redis", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.test");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "tok");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => [{ result: 1 }, { result: 1 }, { result: 1 }] });
    vi.stubGlobal("fetch", fetchMock);
    const res = await call({ type: "click", target: "whatsapp", from: "hero", path: "/" });
    expect(res.statusCode).toBe(204);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://redis.test/pipeline");
    expect(init.headers.Authorization).toBe("Bearer tok");
    expect(JSON.parse(init.body)).toContainEqual(["HINCRBY", expect.stringMatching(/^stats:\d{4}-\d{2}-\d{2}$/), "cf:whatsapp@hero", 1]);
  });

  it("não quebra para o visitante se o Redis falhar", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.test");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "tok");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("rede")));
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await call({ type: "view", path: "/" })).statusCode).toBe(204);
  });
});
