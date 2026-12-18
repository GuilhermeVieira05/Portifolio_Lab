import { describe, expect, it } from "vitest";
import { parseExperienceText } from "./experienceText";

describe("parseExperienceText", () => {
  it("keeps a plain description as a single paragraph", () => {
    expect(parseExperienceText("Desenvolvi APIs REST.")).toEqual({
      paragraphs: ["Desenvolvi APIs REST."],
      bullets: [],
    });
  });

  it("turns lines starting with a dash into bullets", () => {
    const text = "Resumo do cargo.\n- Primeiro tópico\n-   Segundo tópico";
    expect(parseExperienceText(text)).toEqual({
      paragraphs: ["Resumo do cargo."],
      bullets: [
        { title: null, text: "Primeiro tópico" },
        { title: null, text: "Segundo tópico" },
      ],
    });
  });

  it("splits a short lead before the first colon as the bullet title", () => {
    const { bullets } = parseExperienceText("- Qualidade: mutation testing nos PRs: e métricas");
    expect(bullets).toEqual([{ title: "Qualidade", text: "mutation testing nos PRs: e métricas" }]);
  });

  it("does not treat a long sentence with a colon as a title", () => {
    const long = "- Esta frase longa explica bastante coisa antes de chegar aos dois pontos: fim";
    expect(parseExperienceText(long).bullets[0].title).toBeNull();
  });

  it("ignores blank lines and surrounding spaces", () => {
    expect(parseExperienceText("  \n- A \n\n  ")).toEqual({
      paragraphs: [],
      bullets: [{ title: null, text: "A" }],
    });
  });
});
