import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { TextLink } from "@/components/ui/TextLink";
import { homeContent } from "@/content/home";
import { siteImages } from "@/content/images";

export function EducationFeature() {
  const { education } = homeContent;

  return (
    <Section id="childbirth-education">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-aubergine">
              {education.eyebrow}
            </p>
            <h2 className="mt-4 font-sans text-display font-medium text-ink">
              {education.title}
            </h2>
          </div>
          <div className="max-w-sm pb-1">
            <p className="text-sm leading-relaxed text-ink/70">{education.body}</p>
            <div className="mt-5">
              <TextLink href={education.cta.href}>{education.cta.label}</TextLink>
            </div>
          </div>
        </div>

        <SitePhoto
          src={siteImages.education.src}
          alt={siteImages.education.alt}
          sizes="(min-width: 1024px) 80vw, 100vw"
          className="mt-8 aspect-[16/9] w-full md:mt-12"
        />
      </Container>
    </Section>
  );
}
