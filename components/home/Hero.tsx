import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { StarMark } from "@/components/ui/StarMark";
import { TextLink } from "@/components/ui/TextLink";
import { homeContent } from "@/content/home";
import { siteImages } from "@/content/images";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <Section id="hero" padding="none">
      <Container>
        <div className="grid lg:grid-cols-12 lg:min-h-[min(78vh,46rem)]">
          <div className="flex flex-col justify-center py-10 lg:col-span-5 lg:py-12 lg:pr-6 xl:pr-10">
            <p className="hidden font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-aubergine lg:block">
              {homeContent.hero.context}
            </p>
            <HeroHeading className="lg:mt-7" />
            <p className="mt-6 max-w-[36ch] text-[0.975rem] leading-relaxed text-ink/70">
              {homeContent.hero.lede}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href={homeContent.hero.primaryCta.href} withArrow>
                {homeContent.hero.primaryCta.label}
              </Button>
              <TextLink href={homeContent.hero.secondaryCta.href}>
                {homeContent.hero.secondaryCta.label}
              </TextLink>
            </div>
          </div>

          <div className="relative pb-10 lg:col-span-7 lg:py-8">
            <HeroPhotography />
            <p className="mt-5 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-aubergine lg:hidden">
              {homeContent.hero.context}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function HeroHeading({ className }: { className?: string }) {
  const { hero } = homeContent;

  return (
    <h1
      className={cn(
        "max-w-[14ch] font-sans text-hero font-medium text-ink",
        className,
      )}
    >
      {hero.headlineBefore}
      <em className="font-serif text-[1.05em] font-normal italic text-aubergine">
        {hero.headlineAccent}
      </em>
    </h1>
  );
}

function HeroPhotography() {
  return (
    <div className="relative">
      <SitePhoto
        src={siteImages.heroPortrait.src}
        alt={siteImages.heroPortrait.alt}
        priority
        sizes="(min-width: 1024px) 48vw, 100vw"
        className="aspect-[3/4] w-full lg:aspect-auto lg:h-[min(66vh,38rem)]"
      />

      <SitePhoto
        src={siteImages.heroDetail.src}
        alt={siteImages.heroDetail.alt}
        sizes="220px"
        className="mt-4 aspect-[4/3] w-[min(70%,18rem)] lg:absolute lg:-left-12 lg:bottom-10 lg:mt-0 lg:w-48 lg:outline lg:outline-8 lg:outline-bone"
      />

      <div className="absolute right-4 top-4 flex items-center gap-2 text-ivory lg:right-6 lg:top-6">
        <StarMark className="h-3 w-3" />
        <span className="h-8 w-px bg-ivory/70" />
      </div>
    </div>
  );
}
