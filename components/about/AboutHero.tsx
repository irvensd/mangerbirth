import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { aboutContent } from "@/content/about";
import { siteImages } from "@/content/images";

export function AboutHero() {
  const { hero } = aboutContent;

  return (
    <Section id="about-hero" padding="none">
      <Container>
        <div className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-5">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="mt-5 max-w-[14ch] font-sans text-hero font-medium text-ink">
              {hero.headlineBefore}
              <em className="font-serif text-[1.05em] font-normal italic text-aubergine">
                {hero.headlineAccent}
              </em>
            </h1>

            <dl className="mt-10 flex flex-col gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-3">
              {hero.metadata.map((item) => (
                <div key={item.label} className="flex items-baseline gap-2">
                  <dt className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-aubergine">
                    {item.label}
                  </dt>
                  <dd className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink/70">
                    <span aria-hidden="true">— </span>
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SitePhoto
              src={siteImages.founderPortrait.src}
              alt={siteImages.founderPortrait.alt}
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[4/5] w-full max-h-[28rem] lg:aspect-auto lg:h-[min(40rem,52vw)] lg:max-h-[720px]"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
