import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { childbirthEducationContent } from "@/content/childbirth-education";
import { siteImages } from "@/content/images";

export function EducationCoaching() {
  const { coaching } = childbirthEducationContent;

  return (
    <Section id="coaching" className="border-t border-ink/10">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SitePhoto
              src={siteImages.educationCoaching.src}
              alt={siteImages.educationCoaching.alt}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/5] w-full max-h-[24rem] lg:aspect-auto lg:h-[32rem] lg:max-h-[560px]"
            />
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-sans text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-aubergine">
              {coaching.eyebrow}
            </p>
            <h2 className="mt-4 max-w-[16ch] font-sans text-display font-medium text-ink">
              {coaching.title}
            </h2>
            <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-ink/70">
              {coaching.body}
            </p>

            <dl className="mt-8 border-t border-ink/15">
              {coaching.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-ink/15 py-3"
                >
                  <dt className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-ink/55">
                    {fact.label}
                  </dt>
                  <dd className="font-sans text-base font-medium tracking-[-0.02em] text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-sm leading-relaxed text-ink/65">
              {coaching.supporting}
            </p>
            <div className="mt-6">
              <Button href={coaching.cta.href} withArrow>
                {coaching.cta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
