import { Container } from "@/components/layout/Container";
import { CvButton } from "@/components/layout/CvButton";
import { HeaderShell } from "@/components/layout/HeaderShell";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLinks } from "@/components/layout/NavLinks";
import { Button } from "@/components/ui/Button";
import { contactCta, mainNav } from "@/content/navigation";
import { profile } from "@/content/profile";

export function Navbar() {
  return (
    <HeaderShell>
      <Container className="flex h-20 items-center justify-between gap-4 transition-[height] motion-duration-standard motion-ease-standard group-data-compact:h-16 motion-reduce:transition-none">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks items={mainNav} variant="bar" />
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={contactCta.href}>{contactCta.label}</Button>
          <CvButton />
        </div>

        <MobileMenu logo={<Logo />}>
          <nav aria-label="Main" className="mt-4">
            <NavLinks items={mainNav} variant="overlay" />
          </nav>
          <div
            className="menu-item mt-auto flex flex-col gap-3 pt-10"
            style={{ animationDelay: "300ms" }}
          >
            <p className="mb-2 font-heading text-card text-soft-lime">
              {profile.tagline}
            </p>
            <Button href={contactCta.href} className="w-full">
              {contactCta.label}
            </Button>
            <CvButton className="w-full" />
          </div>
        </MobileMenu>
      </Container>
    </HeaderShell>
  );
}
