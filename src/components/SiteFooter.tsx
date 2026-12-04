import Link from "next/link";
import { BookOpen, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getSocialLinks, type SocialKind } from "@/lib/navigation";
import { PORTFOLIO_COPY } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

const socialIcons: Record<SocialKind, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  blog: BookOpen,
};

export function SiteFooter() {
  const year = new Date().getFullYear();
  const socialLinks = getSocialLinks();

  return (
    <footer className="border-t border-line bg-surface py-[30px]">
      <Container className="flex flex-wrap items-center justify-between gap-[14px] text-[0.82rem] text-faint">
        <p>
          © {year} {siteConfig.name}. {PORTFOLIO_COPY.footer.note}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {socialLinks.map((social) => {
            const Icon = socialIcons[social.kind];

            return (
              <a
                key={social.kind}
                href={social.href}
                aria-label={social.label}
                {...(social.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-2 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
              </a>
            );
          })}
          {socialLinks.length > 0 ? (
            <span aria-hidden="true">·</span>
          ) : null}
          <Link
            href="/proyectos"
            className="font-semibold text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
          >
            Proyectos
          </Link>
          <span aria-hidden="true">·</span>
          <Link
            href="/#inicio"
            className="font-semibold text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
          >
            {PORTFOLIO_COPY.footer.backToTop}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
