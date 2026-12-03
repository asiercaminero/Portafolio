"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";
const KEY = "theme";

/** Script que se ejecuta antes de pintar para evitar el parpadeo de tema. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${KEY}");if(t!=="dark"&&t!=="light")t="light";var d=document.documentElement;d.classList.remove("dark","light");d.classList.add(t);}catch(e){}})();`;

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
}

const getSnapshot = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");
const getServerSnapshot = (): Theme => "light";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next: Theme = theme === "light" ? "dark" : "light";

  return (
    <button
      type="button"
      onClick={() => {
        const root = document.documentElement;
        root.classList.remove("dark", "light");
        root.classList.add(next);
        try {
          localStorage.setItem(KEY, next);
        } catch {}
      }}
      className={`group inline-flex h-9 w-9 items-center justify-center rounded-full text-fg-3 transition-colors duration-300 hover:text-fg ${className}`}
      aria-label={next === "dark" ? "Activar modo oscuro" : "Activar modo claro"}
      title={next === "dark" ? "Modo oscuro" : "Modo claro"}
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
      ) : (
        <Moon className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-12" aria-hidden />
      )}
    </button>
  );
}
