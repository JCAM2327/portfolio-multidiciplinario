"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { siteConfig } from "@/lib/site";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export function ContactForm() {
  const formUrl = siteConfig.links.contactForm;

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!formUrl) return;
    setStatus("sending");
    try {
      const response = await fetch(formUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (!formUrl) return null;

  return (
    <section className="max-w-2xl rounded-card border border-line bg-surface p-6 shadow-card">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
        <h2 className="text-[0.95rem] font-bold uppercase tracking-[0.08em] text-ink">
          Formulario de contacto
        </h2>
      </div>

      {status === "success" ? (
        <div className="mt-4 rounded-control bg-[#10b981]/10 p-4 text-[var(--tone-success)] text-sm">
          Mensaje enviado. Gracias por escribirme, lo leo y respondo a la brevedad.
        </div>
      ) : null}

      {status === "error" ? (
        <div className="mt-4 rounded-control bg-[#ef4444]/10 p-4 text-[var(--tone-warning)] text-sm">
          No se pudo enviar el mensaje. Intentalo de nuevo o escribime por LinkedIn.
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-ink mb-1"
            >
              Tu nombre
            </label>
            <input
              id="contact-name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.currentTarget.value })
              }
              className="w-full rounded-control border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
              placeholder="Juan Pérez"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-ink mb-1"
            >
              Tu correo
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.currentTarget.value })
              }
              className="w-full rounded-control border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
              placeholder="juan@ejemplo.com"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-ink mb-1"
          >
            Mensaje
          </label>
          <textarea
            id="contact-message"
            required
            rows={4}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.currentTarget.value })
            }
            className="w-full rounded-control border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
            placeholder="Contame de qué querés hablar..."
          ></textarea>
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-control border border-line bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent-strong"
        >
          {status === "sending" ? (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Enviando...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Enviar mensaje
            </>
          )}
        </button>
      </form>
    </section>
  );
}