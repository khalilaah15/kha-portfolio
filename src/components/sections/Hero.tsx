import Image from "next/image";
import { CvButton } from "@/components/layout/CvButton";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Tag } from "@/components/ui/Tag";
import { TextLink } from "@/components/ui/TextLink";
import { profile } from "@/content/profile";

function HeroVisual() {
  const { portrait, location } = profile;

  return (
    <div className="relative mx-auto w-full max-w-64 md:max-w-72 lg:max-w-72 xl:max-w-80">
      {/* Stand-in for the 3D object planned for Phase 3 */}
      <div
        aria-hidden="true"
        className="absolute -top-4 -right-3 size-36 rounded-[40%_60%_55%_45%] bg-linear-to-br from-electric-blue/70 to-electric-blue/10 sm:-right-6 sm:size-44"
      />

      {portrait ? (
        <div className="relative aspect-4/5 overflow-hidden rounded-card">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            preload
            sizes="(min-width: 80rem) 21rem, (min-width: 64rem) 20rem, (min-width: 48rem) 20rem, 18rem"
            className="object-cover"
          />
        </div>
      ) : (
        <ImagePlaceholder
          label="Portrait photo"
          className="relative aspect-4/5"
        />
      )}

      <span
        aria-hidden="true"
        className="absolute top-6 -left-2 rounded-button bg-ink-navy px-3 py-2 font-mono text-caption text-soft-lime sm:-left-5"
      >
        {"</>"}
      </span>

      <Tag className="absolute bottom-4 left-4 bg-pure-white">
        <span aria-hidden="true" className="size-2 rounded-full bg-electric-blue" />
        {location}
      </Tag>
    </div>
  );
}

export function Hero() {
  return (
    <Section id="hero" spacing="compact" reveal={false} aria-labelledby="hero-title">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-start gap-4 lg:col-span-7">
          <p className="font-heading text-card">{profile.greeting}</p>
          <h1 id="hero-title" className="text-display text-balance max-w-[14ch]">
            {profile.headline}
          </h1>
          <p className="max-w-[55ch] text-body text-muted-foreground">
            {profile.summary}
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href="/#projects">Explore My Work</Button>
            <CvButton />
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </div>

      <div className="mt-4 lg:mt-2">
        <TextLink href="#about" variant="standalone">
          Scroll to explore <span aria-hidden="true">↓</span>
        </TextLink>
      </div>
    </Section>
  );
}
