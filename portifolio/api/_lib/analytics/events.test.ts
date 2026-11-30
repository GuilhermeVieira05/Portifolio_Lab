import { describe, expect, it } from "vitest";
import { buildCommands, deviceOf, isBot, parseEvent, referrerHost, visitorId } from "./events";

const ctx = {
  userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17) Mobile Safari",
  ip: "1.2.3.4",
  country: "BR",
  host: "guilherme-vieira.vercel.app",
  secret: "s",
  day: "2026-11-30",
};

describe("parseEvent", () => {
  it("aceita pageview e normaliza origem, país e dispositivo", () => {
    const e = parseEvent({ type: "view", path: "/sobre", referrer: "https://www.google.com/search?q=x" }, ctx);
    expect(e).toMatchObject({ type: "view", path: "/sobre", referrer: "google.com", country: "BR", device: "mobile" });
  });
  it("aceita clique com destino conhecido", () => {
    expect(parseEvent({ type: "click", target: "whatsapp", from: "hero", path: "/" }, ctx)).toMatchObject({ type: "click", target: "whatsapp", from: "hero" });
  });
  it("rejeita destino desconhecido, tipo inválido e corpo vazio", () => {
    expect(parseEvent({ type: "click", target: "x".repeat(500) }, ctx)).toBeNull();
    expect(parseEvent({ type: "boom" }, ctx)).toBeNull();
    expect(parseEvent(null, ctx)).toBeNull();
  });
  it("ignora bots e user-agent vazio", () => {
    expect(parseEvent({ type: "view", path: "/" }, { ...ctx, userAgent: "Googlebot/2.1" })).toBeNull();
    expect(parseEvent({ type: "view", path: "/" }, { ...ctx, userAgent: "" })).toBeNull();
  });
  it("troca caminhos desconhecidos por 'outras' e sanitiza 'from'", () => {
    expect(parseEvent({ type: "view", path: "/qualquer-coisa" }, ctx)).toMatchObject({ path: "outras" });
    expect(parseEvent({ type: "click", target: "email", from: "<script>" }, ctx)).toMatchObject({ from: "pagina" });
  });
});

describe("helpers", () => {
  it("detecta dispositivo e bot", () => {
    expect(deviceOf("Mozilla/5.0 (iPad)")).toBe("tablet");
    expect(deviceOf("Mozilla/5.0 (Windows NT 10.0)")).toBe("desktop");
    expect(isBot("WhatsApp/2.23")).toBe(true);
  });
  it("trata referrer próprio e inválido como direto", () => {
    expect(referrerHost("https://guilherme-vieira.vercel.app/x", "guilherme-vieira.vercel.app")).toBe("direto");
    expect(referrerHost("lixo", "a.com")).toBe("direto");
    expect(referrerHost("", "a.com")).toBe("direto");
  });
  it("visitante muda por dia e não expõe o IP", () => {
    const a = visitorId("1.2.3.4", "ua", "2026-11-30", "s");
    expect(a).toBe(visitorId("1.2.3.4", "ua", "2026-11-30", "s"));
    expect(a).not.toBe(visitorId("1.2.3.4", "ua", "2026-12-01", "s"));
    expect(a).not.toContain("1.2.3.4");
  });
});

describe("buildCommands", () => {
  it("pageview incrementa contadores e adiciona visitante único", () => {
    const cmds = buildCommands({ type: "view", path: "/", referrer: "direto", country: "BR", device: "mobile", visitor: "abc" }, "2026-11-30");
    expect(cmds).toContainEqual(["HINCRBY", "stats:2026-11-30", "v", 1]);
    expect(cmds).toContainEqual(["PFADD", "uv:2026-11-30", "abc"]);
    expect(cmds.some((c) => c[0] === "EXPIRE")).toBe(true);
  });
  it("clique grava destino e lugar", () => {
    const cmds = buildCommands({ type: "click", target: "email", from: "footer", path: "/", country: "BR", device: "desktop" }, "2026-11-30");
    expect(cmds).toContainEqual(["HINCRBY", "stats:2026-11-30", "cf:email@footer", 1]);
  });
});
