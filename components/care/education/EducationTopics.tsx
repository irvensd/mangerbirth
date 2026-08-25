import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { childbirthEducationContent } from "@/content/childbirth-education";

export function EducationTopics() {
  const { topics } = childbirthEducationContent;

  return (
    <Section id="topics">
      <Container>
        <h2 className="max-w-[16ch] font-sans text-display font-medium text-ink">
          {topics.title}
        </h2>
        <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink/70">
          {topics.intro}
        </p>

        <ol className="mt-10 max-w-4xl border-t border-ink/15">
          {topics.items.map((item) => (
            <li
              key={item.number}
              className="grid gap-3 border-b border-ink/15 py-6 sm:grid-cols-[4.5rem_1fr] sm:gap-8 sm:py-7"
            >
              <span className="font-sans text-[1.375rem] font-medium tracking-[-0.03em] text-ink/35 md:text-[1.75rem]">
                {item.number}
              </span>
              <div>
                <h3 className="font-sans text-lg font-medium tracking-[-0.02em] text-ink md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[48ch] text-base leading-[1.6] text-ink/80 md:text-[1.0625rem]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
