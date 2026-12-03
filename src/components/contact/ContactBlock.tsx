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
    "mt-4 block w-full rounded-none border-0 border-b border-ash/40 bg-transparent px-0 pb-4 text-[24px] font-light leading-[1.3] tracking-[-0.02em] text-bone outline-none transition-colors placeholder:text-ash/60 focus:border-iris focus-visible:outline-none";

  return (
    <form onSubmit={onSubmit} className="grid gap-12">
      <label className="block">
        <span className="t-label text-ash">Nombre</span>
        <input className={field} name="nombre" autoComplete="name" placeholder="Tu nombre" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="block">
        <span className="t-label text-ash">Mensaje</span>
        <textarea
          className={`${field} min-h-[140px] resize-y`}
          name="mensaje"
          required
          placeholder="Cuéntame tu idea o tu proyecto"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <button
          type="submit"
          className="t-nav inline-flex h-12 items-center gap-3 rounded-full bg-iris px-7 text-bone transition-[transform,background-color] duration-300 hover:bg-[#6c3cff] active:scale-[0.97]"
        >
          Escribir correo <span aria-hidden>→</span>
        </button>
        <p className="t-small text-ash">Se abrirá tu aplicación de correo.</p>
      </div>
    </form>
  );
}
