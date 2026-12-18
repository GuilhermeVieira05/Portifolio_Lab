import { parseExperienceText } from "../lib/experienceText";

/** Texto da experiência: parágrafos e, se houver linhas com "- ", uma lista de tópicos. */
export function ExperienceDescription({ text }: { text: string }) {
  const { paragraphs, bullets } = parseExperienceText(text);
  return (
    <>
      {paragraphs.map((p) => <p key={p}>{p}</p>)}
      {bullets.length > 0 && (
        <ul className="xp-list">
          {bullets.map((b) => (
            <li key={b.text}>
              {b.title && <strong>{b.title}: </strong>}
              {b.text}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
