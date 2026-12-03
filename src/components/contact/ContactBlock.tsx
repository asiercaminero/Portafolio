"use client";

import { useState } from "react";

/**
 * Bloque de contacto. No hay servidor de formularios: al enviar se abre la
 * aplicación de correo con el mensaje ya escrito, dirigido a la dirección pública.
 * Campos transparentes, esquinas rectas y una sola regla negra de 1 px.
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
    "t-body mt-3 block w-full rounded-none border-0 border-b border-figure-black bg-transparent px-0 pb-3 text-[14px] leading-[1.5] text-absolute-black outline-none placeholder:text-machine-gray focus-visible:outline-none focus-visible:border-b-2";

  return (
    <form onSubmit={onSubmit} className="grid gap-10">
      <label className="block">
        <span className="t-nav text-machine-gray">Nombre</span>
        <input className={field} name="nombre" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="block">
        <span className="t-nav text-machine-gray">Mensaje</span>
        <textarea
          className={`${field} min-h-[120px] resize-y`}
          name="mensaje"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <button
          type="submit"
          className="t-button inline-flex h-11 items-center rounded-[24px] border border-figure-black bg-figure-black px-8 text-lab-white transition-colors hover:bg-transparent hover:text-figure-black"
        >
          Escribir correo
        </button>
        <p className="t-body text-machine-gray">Se abrirá tu aplicación de correo.</p>
      </div>
    </form>
  );
}
