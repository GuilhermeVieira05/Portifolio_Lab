import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    __mountHero3d?: (canvas: HTMLCanvasElement, onReady?: () => void) => (() => void) | null;
  }
}

let scriptPromise: Promise<void> | null = null;
function loadScript(): Promise<void> {
  if (window.__mountHero3d) return Promise.resolve();
  scriptPromise ??= new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "/3d/hero3d.js";
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error("hero3d failed to load"));
    document.head.appendChild(el);
  });
  return scriptPromise;
}

/** Cena 3D (Three.js) carregada sob demanda. A imagem estática aparece primeiro e some quando o WebGL está pronto. */
export function Hero3D() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let dispose: (() => void) | null = null;
    let cancelled = false;
    const start = () =>
      loadScript()
        .then(() => {
          if (cancelled || !canvas.current || !window.__mountHero3d) return;
          dispose = window.__mountHero3d(canvas.current, () => setReady(true));
        })
        .catch(() => undefined);
    // espera o navegador ficar ocioso para não competir com o primeiro desenho
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const handle = idle ? idle(start) : window.setTimeout(start, 200);
    return () => {
      cancelled = true;
      if (!idle) clearTimeout(handle);
      dispose?.();
    };
  }, []);

  return (
    <div className="stage" aria-hidden="true">
      <img className="knot" src="/3d/hero.png" alt="" width={900} height={760} style={ready ? { display: "none" } : undefined} />
      <canvas ref={canvas} className={`live3d${ready ? " on" : ""}`} />
    </div>
  );
}
