import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { handleClick, trackView } from "./analytics";

/** Registra a visita a cada troca de rota e os cliques em contatos/links externos. */
export function useAnalytics() {
  const { pathname } = useLocation();
  useEffect(() => trackView(pathname), [pathname]);
  useEffect(() => {
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);
}
