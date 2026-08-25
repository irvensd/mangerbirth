import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { prenatalPostpartumContent } from "@/content/prenatal-postpartum";

export function PrenatalCoaching() {
  const { coaching } = prenatalPostpartumContent;

  return (
    <Section id="birth-prep-coaching" className="border-t border-ink/10">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{coaching.eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-[16ch] font-sans text-display font-medium text-ink">
              {coaching.title}
            </h2>
            <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-ink/70">
              {coaching.body}
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="font-sans text-2xl font-medium tracking-[-0.03em] text-ink">
              {coaching.priceLabel}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">
              {coaching.supporting}
            </p>
            <div className="mt-6">
              <Button href={coaching.cta.href} variant="secondary" withArrow>
                {coaching.cta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
