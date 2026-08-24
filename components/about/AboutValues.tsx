import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { aboutContent } from "@/content/about";

export function AboutValues() {
  const { values } = aboutContent;

  return (
    <Section id="values" className="border-t border-ink/10">
      <Container>
        <Eyebrow>{values.eyebrow}</Eyebrow>

        <ol className="mt-8 border-t border-ink/15">
          {values.items.map((item) => (
            <li
              key={item.title}
              className="grid gap-3 border-b border-ink/15 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-8"
            >
              <h3 className="font-sans text-2xl font-medium tracking-[-0.03em] text-ink md:col-span-5 md:text-3xl">
                {item.title}
                <em className="font-serif text-[1.08em] font-normal italic text-aubergine">
                  .
                </em>
              </h3>
              <p className="max-w-[42ch] text-sm leading-relaxed text-ink/70 md:col-span-6 md:col-start-7">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
