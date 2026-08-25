import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { childbirthEducationContent } from "@/content/childbirth-education";

export function EducationCta() {
  const { cta } = childbirthEducationContent;

  return (
    <Section id="begin" tone="ink" padding="none" className="py-16 md:py-24 lg:py-[6.5rem]">
      <Container>
        <h2 className="max-w-[18ch] font-sans text-display font-medium text-ivory">
          {cta.title}
        </h2>
        <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-ivory/70">
          {cta.body}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href={cta.primaryCta.href} variant="light" withArrow>
            {cta.primaryCta.label}
          </Button>
          <TextLink href={cta.secondaryCta.href} tone="dark">
            {cta.secondaryCta.label}
          </TextLink>
        </div>
      </Container>
    </Section>
  );
}
