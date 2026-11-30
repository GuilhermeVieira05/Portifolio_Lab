import { describe, expect, it } from "vitest";
import { aggregate, lastDays } from "./report";

describe("lastDays", () => {
  it("gera datas crescentes terminando em hoje", () => {
    expect(lastDays(3, new Date("2026-03-01T12:00:00Z"))).toEqual(["2026-02-27", "2026-02-28", "2026-03-01"]);
  });
});

describe("aggregate", () => {
  const hashes: Record<string, number>[] = [
    { v: 10, "p:/": 8, "p:/sobre": 2, "c:whatsapp": 3, "cf:whatsapp@hero": 2, "cf:whatsapp@fab": 1, "r:direto": 6, "r:google.com": 4, "k:BR": 10, "d:mobile": 7, "d:desktop": 3 },
    { v: 5, "p:/": 5, "c:whatsapp": 1, "c:github": 2, "r:google.com": 5, "k:BR": 4, "k:PT": 1, "d:desktop": 5 },
  ];
  const r = aggregate(["2026-11-29", "2026-11-30"], hashes, [8, 4], 11);

  it("soma totais e separa cliques de contato", () => {
    expect(r.totals).toEqual({ views: 15, visitors: 11, clicks: 6, contacts: 4 });
  });
  it("monta série diária", () => {
    expect(r.days[0]).toEqual({ date: "2026-11-29", views: 10, visitors: 8, clicks: 3 });
  });
  it("ranqueia por contagem", () => {
    expect(r.clicks[0]).toEqual({ key: "whatsapp", count: 4 });
    expect(r.referrers[0]).toEqual({ key: "google.com", count: 9 });
    expect(r.clickPlaces[0]).toEqual({ key: "whatsapp@hero", count: 2 });
    expect(r.countries.map((c) => c.key)).toEqual(["BR", "PT"]);
  });
  it("lida com dias vazios", () => {
    const empty = aggregate(["2026-11-30"], [{}], [0], 0);
    expect(empty.totals).toEqual({ views: 0, visitors: 0, clicks: 0, contacts: 0 });
  });
});
