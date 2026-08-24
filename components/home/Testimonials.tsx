import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";

export function Testimonials() {
  const { testimonials } = homeContent;

  return (
    <Section id="testimonials" tone="oat">
      <Container>
        <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-aubergine">
          {testimonials.eyebrow}
        </p>
        <h2 className="mt-4 font-sans text-display font-medium text-ink">
          {testimonials.title}
        </h2>
      </Container>
    </Section>
  );
}
