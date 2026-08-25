import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { careContent } from "@/content/care";

export function CareIntro() {
  const { intro } = careContent;

  return (
    <Section id="how-this-care-works" className="border-t border-ink/10">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-aubergine lg:col-span-3">
            {intro.heading}
          </h2>
          <div className="max-w-[54ch] lg:col-span-8 lg:col-start-5">
            {intro.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-5 text-lg leading-relaxed text-ink/80 first:mt-0 md:text-xl md:leading-relaxed"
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
