import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { childbirthEducationContent } from "@/content/childbirth-education";

export function EducationCoachingFits() {
  const { coachingFits } = childbirthEducationContent;

  return (
    <Section
      id="coaching-fits"
      padding="none"
      className="border-t border-ink/10 py-10 md:py-12"
    >
      <Container>
        <div className="max-w-3xl">
          <h2 className="max-w-[18ch] font-sans text-display font-medium text-ink">
            {coachingFits.title}
          </h2>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink/70 md:text-[1.0625rem]">
            {coachingFits.body}
          </p>
        </div>
      </Container>
    </Section>
  );
}
