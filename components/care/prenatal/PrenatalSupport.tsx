import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { prenatalPostpartumContent } from "@/content/prenatal-postpartum";
import { siteImages } from "@/content/images";

export function PrenatalSupport() {
  const { prenatal } = prenatalPostpartumContent;

  return (
    <Section id="prenatal-support" className="border-t border-ink/10">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SitePhoto
              src={siteImages.heroDetail.src}
              alt={siteImages.heroDetail.alt}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/5] w-full max-h-[24rem] lg:aspect-auto lg:h-[32rem] lg:max-h-[560px]"
            />
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Eyebrow>{prenatal.eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-[16ch] font-sans text-display font-medium text-ink">
              {prenatal.title}
            </h2>
            <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-ink/70">
              {prenatal.introduction}
            </p>
            <ul className="mt-8 border-t border-ink/15">
              {prenatal.includes.map((item) => (
                <li
                  key={item}
                  className="border-b border-ink/15 py-3 text-sm leading-relaxed text-ink/80"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
