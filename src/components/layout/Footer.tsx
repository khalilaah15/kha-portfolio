import { Container } from "@/components/layout/Container";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { contactCta, mainNav } from "@/content/navigation";
import { profile } from "@/content/profile";

const footerNav = mainNav.filter((item) => item.href !== "/");

export function Footer() {
  return (
    <footer className="surface-dark border-t border-foreground/15 py-12 lg:py-16">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col items-start gap-2">
            <Logo />
            <p className="font-heading text-card text-soft-lime">
              {profile.tagline}
            </p>
          </div>
          <Button href={contactCta.href} className="w-full md:w-auto">
            {contactCta.label}
          </Button>
        </div>

        <div className="flex flex-col gap-8 border-t border-foreground/15 pt-8 md:flex-row md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-col items-start md:flex-row md:gap-8">
              {footerNav.map(({ label, href }) => (
                <li key={href}>
                  <TextLink href={href} variant="standalone">
                    {label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>

          <ul
            aria-label="Social links"
            className="flex flex-col items-start md:flex-row md:flex-wrap md:gap-x-8"
          >
            {profile.socials.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <TextLink
                    href={href}
                    variant="standalone"
                    external={href.startsWith("http")}
                  >
                    {label}
                  </TextLink>
                ) : (
                  <span className="inline-flex min-h-11 items-center text-muted-foreground">
                    {label} (coming soon)
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-caption text-muted-foreground">
          © <CurrentYear buildYear={new Date().getFullYear()} /> {profile.name}
        </p>
      </Container>
    </footer>
  );
}
