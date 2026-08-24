import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { StarMark } from "@/components/ui/StarMark";
import { aboutContent } from "@/content/about";

export function AboutWhy() {
  const { why } = aboutContent;

  return (
    <Section id="why" tone="aubergine">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <StarMark className="h-3.5 w-3.5 text-ivory/80" />
              <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-ivory/70">
                {why.eyebrow}
              </p>
            </div>
            <h2 className="mt-6 max-w-[12ch] font-sans text-display font-medium text-ivory">
              {why.title}
            </h2>
          </div>

          <div className="max-w-[54ch] lg:col-span-7 lg:col-start-6">
            {why.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-5 text-base leading-relaxed text-ivory/80 first:mt-0 md:text-[1.0625rem]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
