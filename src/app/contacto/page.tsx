import type { Metadata } from "next";
import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Github,
  Linkedin,
  Send,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { PendingNotice } from "@/components/ui/PendingNotice";
import { PORTFOLIO_COPY } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Mis enlaces profesionales y medios de contacto. Escríbeme cuando quieras.",
  alternates: { canonical: "/contacto" },
};

interface ContactChannel {
  href?: string;
  label: string;
  description: string;
  pendingDescription: string;
  icon: LucideIcon;
  external: boolean;
}

function getContactChannels(): ContactChannel[] {
  const channels: ContactChannel[] = [
    {
      href: siteConfig.links.github,
      label: "GitHub",
      description: "Repositorios y actividad pública.",
      pendingDescription: "Perfil público pendiente de configurar.",
      icon: Github,
      external: true,
    },
    {
      href: siteConfig.links.linkedin,
      label: "LinkedIn",
      description: "Trayectoria profesional.",
      pendingDescription: "Perfil pendiente de configurar.",
      icon: Linkedin,
      external: true,
    },
  ];

  if (siteConfig.links.blog) {
    channels.push({
      href: siteConfig.links.blog,
      label: "Blog",
      description: "Avances y aprendizajes documentados.",
      pendingDescription: "URL pendiente de configurar.",
      icon: BookOpen,
      external: true,
    });
  }

  return channels;
}

export default function ContactPage() {
  const { contact } = PORTFOLIO_COPY;
  const channels = getContactChannels();
  const activeChannels = channels.filter((channel) => channel.href);
  const formUrl = siteConfig.links.contactForm;

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [formData, setFormData] = useState({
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

  return (
    <Container>
      <PageHeader
        eyebrow={contact.eyebrow}
        title={contact.title}
        description={contact.lead}
      />

      <div className="flex flex-col gap-6 pb-16 pt-10">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((channel) => {
            const Icon = channel.icon;

            if (!channel.href) {
              return (
                <li key={channel.label}>
                  <div className="flex h-full items-start gap-4 rounded-card border border-dashed border-line-strong bg-surface/60 p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-muted text-faint">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="text-sm font-semibold text-ink">
                        {channel.label}
                      </span>
                      <span className="text-sm leading-relaxed text-muted">
                        {channel.pendingDescription}
                      </span>
                      <span className="mt-1 w-fit rounded-full border border-line bg-surface-muted px-2 py-0.5 text-[0.68rem] font-bold uppercase tracking-[0.04em] text-faint">
                        {contact.pendingValue}
                      </span>
                    </span>
                  </div>
                </li>
              );
            }

            return (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group block h-full rounded-card focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-2 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  <Card className="flex h-full items-start gap-4 p-5 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-accent/40 group-hover:shadow-md motion-reduce:transform-none">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-line bg-accent-soft text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-contrast">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-ink">
                          {channel.label}
                        </span>
                        {channel.external ? (
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transform-none"
                          />
                        ) : null}
                      </span>
                      <span className="text-sm leading-relaxed text-muted">
                        {channel.description}
                      </span>
                    </span>
                  </Card>
                </a>
              </li>
            );
          })}
        </ul>

        {activeChannels.length === 0 ? (
          <PendingNotice>
            Mis enlaces de contacto siguen pendientes de confirmación. Los
            configuro con las variables `NEXT_PUBLIC_GITHUB_URL` y
            `NEXT_PUBLIC_LINKEDIN_URL`.
          </PendingNotice>
        ) : null}

        {formUrl ? (
          <section className="max-w-2xl rounded-card border border-line bg-surface p-6 shadow-card">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
              <h2 className="text-[0.95rem] font-bold uppercase tracking-[0.08em] text-ink">
                Formulario de contacto
              </h2>
            </div>

            {status === "success" ? (
              <div className="mt-4 rounded-control bg-[#10b981]/10 p-4 text-[var(--tone-success)] text-sm">
                Mensaje enviado. Gracias por escribirme, lo leo y respondo a la
                brevedad.
              </div>
            ) : null}

            {status === "error" ? (
              <div className="mt-4 rounded-control bg-[#ef4444]/10 p-4 text-[var(--tone-warning)] text-sm">
                No se pudo enviar el mensaje. Intentalo de nuevo o escribime por
                LinkedIn.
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
        ) : null}
      </div>
    </Container>
  );
}
