/**
 * Métricas anônimas do site público: visitas e cliques em contatos.
 * Sem cookies; o servidor só guarda contadores. Veja api/track.ts.
 */
const OPT_OUT_KEY = "no-track";

export const isTrackingDisabled = () => {
  try {
    return import.meta.env.DEV || localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return import.meta.env.DEV;
  }
};

/** Usado no admin para não contar as próprias visitas neste navegador. */
export function setTrackingOptOut(optOut: boolean) {
  try {
    if (optOut) localStorage.setItem(OPT_OUT_KEY, "1");
    else localStorage.removeItem(OPT_OUT_KEY);
  } catch {
    /* navegador sem localStorage: ignora */
  }
}

export const isTrackingOptedOut = () => {
  try {
    return localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
};

function send(payload: Record<string, string>) {
  if (isTrackingDisabled()) return;
  const body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) return;
    fetch("/api/track", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => {});
  } catch {
    /* métricas nunca devem quebrar o site */
  }
}

export const trackView = (path: string) => send({ type: "view", path, referrer: document.referrer });

export type ClickTarget = "whatsapp" | "email" | "linkedin" | "github" | "curriculo" | "externo";

/** Descobre o tipo de destino pelo link; null para navegação interna. */
export function classifyLink(anchor: HTMLAnchorElement, ownHost = location.host): ClickTarget | null {
  const href = anchor.getAttribute("href") ?? "";
  if (href.startsWith("mailto:")) return "email";
  if (anchor.hasAttribute("download") || /\.pdf($|\?)/i.test(href)) return "curriculo";
  let url: URL;
  try {
    url = new URL(href, location.href);
  } catch {
    return null;
  }
  if (url.host === ownHost) return null;
  if (url.hostname === "wa.me" || url.hostname.endsWith("whatsapp.com")) return "whatsapp";
  if (url.hostname.endsWith("linkedin.com")) return "linkedin";
  if (url.hostname.endsWith("github.com")) return "github";
  return /^https?:$/.test(url.protocol) ? "externo" : null;
}

/** Em qual parte da página o clique aconteceu (hero, cta, rodapé, botão flutuante...). */
export function clickOrigin(el: Element): string {
  const named = el.closest("[data-from]")?.getAttribute("data-from");
  if (named) return named;
  if (el.closest(".fab")) return "fab";
  if (el.closest("header, nav")) return "nav";
  if (el.closest("footer")) return "rodape";
  return "pagina";
}

export function handleClick(event: MouseEvent) {
  const anchor = (event.target as Element | null)?.closest?.("a");
  if (!anchor) return;
  const target = classifyLink(anchor as HTMLAnchorElement);
  if (target) send({ type: "click", target, from: clickOrigin(anchor), path: location.pathname });
}
