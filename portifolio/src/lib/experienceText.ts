export type ExperienceBullet = { title: string | null; text: string };
export type ExperienceText = { paragraphs: string[]; bullets: ExperienceBullet[] };

/** Até este tamanho, o trecho antes dos dois pontos vira o título em negrito do tópico. */
const MAX_TITLE_LENGTH = 40;
const BULLET = /^-\s+/;

function toBullet(line: string): ExperienceBullet {
  const text = line.replace(BULLET, "");
  const colon = text.indexOf(":");
  if (colon <= 0 || colon > MAX_TITLE_LENGTH) return { title: null, text };
  return { title: text.slice(0, colon).trim(), text: text.slice(colon + 1).trim() };
}

/** Descrição da experiência: linhas que começam com "- " viram tópicos; as outras, parágrafos. */
export function parseExperienceText(raw: string): ExperienceText {
  const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
  return {
    paragraphs: lines.filter((l) => !BULLET.test(l)),
    bullets: lines.filter((l) => BULLET.test(l)).map(toBullet),
  };
}
