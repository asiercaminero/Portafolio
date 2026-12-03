"use client";

import { useEffect } from "react";

/**
 * Al abrir la portada con un ancla (p. ej. «/#concursos», o desde una ruta antigua
 * que redirige aquí), baja hasta la sección una vez montada la página.
 */
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" }), 80);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}
