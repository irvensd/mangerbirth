import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { TextLink } from "@/components/ui/TextLink";
import { prenatalPostpartumContent } from "@/content/prenatal-postpartum";
import { siteImages } from "@/content/images";

export function PrenatalHero() {
  const { hero } = prenatalPostpartumContent;

  return (
    <Section id="prenatal-hero" padding="none">
      <Container>
        <div className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-5">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="mt-5 max-w-[16ch] font-sans text-hero font-medium text-ink">
              {hero.headlineBefore}
              <em className="font-serif text-[1.05em] font-normal italic text-aubergine">
                {hero.headlineAccent}
              </em>
            </h1>
            <p className="mt-6 max-w-[42ch] text-[0.975rem] leading-relaxed text-ink/70">
              {hero.lede}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href={hero.primaryCta.href} withArrow>
                {hero.primaryCta.label}
              </Button>
              <TextLink href={hero.secondaryCta.href}>{hero.secondaryCta.label}</TextLink>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SitePhoto
              src={siteImages.heroPortrait.src}
              alt={siteImages.heroPortrait.alt}
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[4/5] w-full max-h-[28rem] lg:aspect-auto lg:h-[min(38rem,50vw)] lg:max-h-[640px]"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
