import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { TextLink } from "@/components/ui/TextLink";
import { homeContent } from "@/content/home";
import { siteImages } from "@/content/images";

export function AboutPreview() {
  const { about } = homeContent;

  return (
    <Section id="about">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
          <div className="lg:col-span-6 xl:col-span-7">
            {/*
              TODO: Replace aboutScene with Jenee's commissioned founder photograph.
              Do not use a stock portrait as a stand-in for the founder.
            */}
            <SitePhoto
              src={siteImages.aboutScene.src}
              alt={siteImages.aboutScene.alt}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="aspect-[4/5] w-full max-h-[28rem] lg:aspect-auto lg:h-[min(42rem,52vw)] lg:max-h-[720px]"
            />
          </div>

          <div className="lg:col-span-6 xl:col-span-5">
            <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-aubergine">
              {about.eyebrow}
            </p>
            <h2 className="mt-4 max-w-[12ch] font-sans text-display font-medium text-ink">
              {about.title}
            </h2>
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-ink/70">
              {about.introduction}
            </p>
            <div className="mt-8">
              <TextLink href={about.cta.href}>{about.cta.label}</TextLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
