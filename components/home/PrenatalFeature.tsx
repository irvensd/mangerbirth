import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { TextLink } from "@/components/ui/TextLink";
import { homeContent } from "@/content/home";
import { siteImages } from "@/content/images";

export function PrenatalFeature() {
  const { prenatal } = homeContent;

  return (
    <Section id="prenatal-postpartum" className="border-t border-ink/10">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-aubergine">
              {prenatal.eyebrow}
            </p>
            <h2 className="mt-4 max-w-[14ch] font-sans text-display font-medium text-ink">
              {prenatal.title}
            </h2>
            <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-ink/70">
              {prenatal.body}
            </p>
            <div className="mt-8">
              <TextLink href={prenatal.cta.href}>{prenatal.cta.label}</TextLink>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SitePhoto
              src={siteImages.prenatal.src}
              alt={siteImages.prenatal.alt}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/5] w-full max-h-[24rem] lg:aspect-auto lg:h-[32rem] lg:max-h-[560px]"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
