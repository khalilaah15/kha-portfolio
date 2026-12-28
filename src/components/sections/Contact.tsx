import { CvButton } from "@/components/layout/CvButton";
import { Section } from "@/components/layout/Section";
import { TextLink } from "@/components/ui/TextLink";
import { AmbientSculpture } from "@/components/ui/AmbientSculpture";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <Section id="contact" tone="dark" aria-labelledby="contact-title">
      <div className="relative isolate grid gap-8 lg:grid-cols-12">
        <AmbientSculpture variant="orbit" className="-right-6 -top-10 h-56 w-56 opacity-35" />
        <div className="relative z-10 lg:col-span-7">
          <p className="font-mono text-caption uppercase tracking-wider text-soft-lime">
            Contact
          </p>
          <h2
            id="contact-title"
            className="mt-3 text-[clamp(1.75rem,1.25rem+2vw,2.75rem)] leading-tight font-bold text-balance"
          >
            Have an interesting idea? Let’s build something meaningful.
          </h2>
        </div>

        <div className="relative z-10 lg:col-span-5">
          <ul aria-label="Contact details">
            {profile.socials.map(({ label, href }) => (
              <li
                key={label}
                className="flex min-h-14 items-center justify-between gap-4 border-t border-foreground/15"
              >
                <span className="font-mono text-caption uppercase tracking-wider text-muted-foreground">
                  {label}
                </span>
                {href ? (
                  <TextLink
                    href={href}
                    variant="standalone"
                    external={href.startsWith("http")}
                  >
                    {href.startsWith("mailto:")
                      ? href.slice("mailto:".length)
                      : `Visit ${label}`}
                  </TextLink>
                ) : (
                  <span className="text-small text-muted-foreground">
                    Coming soon
                  </span>
                )}
              </li>
            ))}
          </ul>
          <CvButton className="mt-4 w-full sm:w-auto" />
        </div>
      </div>
    </Section>
  );
}
