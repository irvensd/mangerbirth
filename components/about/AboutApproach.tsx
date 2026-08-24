import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { aboutContent } from "@/content/about";

export function AboutApproach() {
  const { approach } = aboutContent;

  return (
    <Section id="approach">
      <Container>
        <Eyebrow>{approach.eyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-[16ch] font-sans text-display font-medium text-ink">
          {approach.title}
        </h2>
        <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-ink/70">
          {approach.introduction}
        </p>

        <ol className="mt-10 grid gap-0 border-t border-ink/15 md:grid-cols-3">
          {approach.dimensions.map((dimension) => (
            <li
              key={dimension.number}
              className="border-ink/15 py-7 md:border-l md:px-8 md:py-8 md:first:border-l-0 md:first:pl-0"
            >
              <span className="font-sans text-[0.75rem] tracking-[0.18em] text-aubergine">
                {dimension.number}
              </span>
              <h3 className="mt-4 font-sans text-lg font-medium tracking-[-0.02em] text-ink">
                {dimension.title}
              </h3>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
