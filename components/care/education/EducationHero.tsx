import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { TextLink } from "@/components/ui/TextLink";
import { childbirthEducationContent } from "@/content/childbirth-education";
import { siteImages } from "@/content/images";

export function EducationHero() {
  const { hero } = childbirthEducationContent;

  return (
    <Section id="education-hero" padding="none">
      <Container>
        <div className="py-14 md:py-20 lg:py-24">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-[16ch] font-sans text-hero font-medium text-ink">
            {hero.headlineBefore}
            <em className="font-serif text-[1.05em] font-normal italic text-aubergine">
              {hero.headlineAccent}
            </em>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[0.975rem] leading-relaxed text-ink/70">
            {hero.lede}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={hero.primaryCta.href} withArrow>
              {hero.primaryCta.label}
            </Button>
            <TextLink href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </TextLink>
          </div>
        </div>

        <SitePhoto
          src={siteImages.educationHero.src}
          alt={siteImages.educationHero.alt}
          priority
          sizes="(min-width: 1024px) 80vw, 100vw"
          className="mb-14 aspect-[16/9] w-full max-h-[28rem] md:mb-20 md:max-h-[36rem] lg:mb-24"
        />
      </Container>
    </Section>
  );
}
