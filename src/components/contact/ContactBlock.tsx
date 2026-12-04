"use client";

import { useState } from "react";

/**
 * Formulario de contacto. No hay servidor de formularios: al enviar se abre la
 * aplicación de correo con el mensaje ya escrito, dirigido a la dirección pública.
 */
export function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = name ? `Contacto desde el portafolio · ${name}` : "Contacto desde el portafolio";
    const body = message + (name ? `\n\n${name}` : "");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const field =
    "mt-3 block w-full rounded-[14px] border border-white/10 bg-white/[0.04] px-5 py-4 text-[18px] font-light leading-[1.4] text-bone outline-none transition-[border-color,background-color] placeholder:text-ash/70 hover:border-white/20 focus:border-iris focus:bg-white/[0.06]";

  return (
    <form onSubmit={onSubmit} className="grid gap-7">
      <label className="block">
        <span className="t-label text-ash">Nombre</span>
        <input className={field} name="nombre" autoComplete="name" placeholder="Tu nombre" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="block">
        <span className="t-label text-ash">Mensaje</span>
        <textarea
          className={`${field} min-h-[150px] resize-y`}
          name="mensaje"
          required
          placeholder="Cuéntame tu idea o tu proyecto"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 pt-1">
        <p className="t-small text-ash">Se abrirá tu aplicación de correo.</p>
        <button
          type="submit"
          className="t-nav inline-flex h-12 items-center gap-3 rounded-full bg-iris px-7 text-bone transition-[transform,background-color] duration-300 hover:bg-[#6c3cff] active:scale-[0.97]"
        >
          Escribir correo <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}

/** Correo visible con botón para copiarlo. */
export function EmailCard({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[18px] border border-white/10 bg-black/60 px-5 py-4 backdrop-blur-md">
      <span className="min-w-0 flex-1">
        <span className="t-label block text-ash">Correo</span>
        <a href={`mailto:${email}`} className="t-title link-ghost mt-1.5 inline-block break-all text-bone">
          {email}
        </a>
      </span>
      <button
        type="button"
        onClick={copy}
        className="t-nav inline-flex h-10 items-center rounded-full border border-white/15 px-5 text-bone transition-colors hover:border-spark hover:text-spark"
        aria-live="polite"
      >
        {copied ? "Copiado ✓" : "Copiar"}
      </button>
    </div>
  );
}
