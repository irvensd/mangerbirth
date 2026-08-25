import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { prenatalPostpartumContent } from "@/content/prenatal-postpartum";

export function PrenatalComplement() {
  const { complement } = prenatalPostpartumContent;

  return (
    <Section id="complement" className="border-t border-ink/10">
      <Container>
        <h2 className="max-w-[18ch] font-sans text-display font-medium text-ink">
          {complement.title}
        </h2>
        <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-ink/70 md:text-[1.0625rem]">
          {complement.body}
        </p>
      </Container>
    </Section>
  );
}
