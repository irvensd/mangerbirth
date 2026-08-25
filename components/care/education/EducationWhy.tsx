import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { childbirthEducationContent } from "@/content/childbirth-education";

export function EducationWhy() {
  const { why } = childbirthEducationContent;

  return (
    <Section id="why-preparation" className="border-t border-ink/10">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 className="max-w-[12ch] font-sans text-display font-medium text-ink lg:col-span-5">
            {why.title}
          </h2>
          <p className="max-w-[52ch] text-base leading-relaxed text-ink/70 md:text-[1.0625rem] lg:col-span-6 lg:col-start-7">
            {why.body}
          </p>
        </div>
      </Container>
    </Section>
  );
}
