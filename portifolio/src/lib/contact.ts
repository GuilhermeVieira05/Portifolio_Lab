import { userData } from "../data/userData";

const digits = (v: string) => v.replace(/\D/g, "");

export function whatsappUrl(message?: string): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits(userData.telefone)}${text}`;
}

export const mailtoUrl = () => `mailto:${userData.links?.email ?? userData.emailName}`;

/** Canais de contato exibidos no rodapé e na página de contato (uma lista só). */
export function contactChannels() {
  const u = userData;
  return [
    { key: "whatsapp", label: "WhatsApp", detail: u.telefone, href: whatsappUrl() },
    { key: "email", label: "E-mail", detail: u.emailName, href: mailtoUrl() },
    { key: "linkedin", label: "LinkedIn", detail: u.linkedinName, href: u.links?.linkedin ?? "" },
    { key: "github", label: "GitHub", detail: u.githubName, href: u.links?.github ?? "" },
  ].filter((c) => c.href);
}
