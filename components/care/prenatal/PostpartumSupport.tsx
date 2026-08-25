import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { prenatalPostpartumContent } from "@/content/prenatal-postpartum";
import { siteImages } from "@/content/images";

export function PostpartumSupport() {
  const { postpartum } = prenatalPostpartumContent;

  return (
    <Section id="postpartum-support" tone="aubergine">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-ivory/70">
              {postpartum.eyebrow}
            </p>
            <h2 className="mt-4 max-w-[14ch] font-sans text-display font-medium text-ivory">
              {postpartum.title}
            </h2>
            <p className="mt-6 border-t border-ivory/25 pt-5 font-sans text-sm font-medium uppercase tracking-[0.18em] text-ivory">
              {postpartum.through}
            </p>
            <ul className="mt-8 border-t border-ivory/20">
              {postpartum.includes.map((item) => (
                <li
                  key={item}
                  className="border-b border-ivory/20 py-3 text-sm leading-relaxed text-ivory/85"
                >
                  {item}
                </li>
              ))}
            </ul>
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
