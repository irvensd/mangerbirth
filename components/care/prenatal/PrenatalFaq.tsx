import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { prenatalPostpartumContent } from "@/content/prenatal-postpartum";

export function PrenatalFaq() {
  const { faq } = prenatalPostpartumContent;

  return (
    <Section id="faq">
      <Container>
        <h2 className="max-w-[16ch] font-sans text-display font-medium text-ink">
          {faq.title}
        </h2>
        <div className="mt-8 max-w-3xl">
          <Accordion items={faq.items} />
        </div>
      </Container>
    </Section>
  );
}
