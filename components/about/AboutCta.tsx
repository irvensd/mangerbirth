import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { StarMark } from "@/components/ui/StarMark";
import { TextLink } from "@/components/ui/TextLink";
import { aboutContent } from "@/content/about";

export function AboutCta() {
  const { cta } = aboutContent;

  return (
    <Section id="visit" tone="ink" padding="none" className="py-16 md:py-24 lg:py-[6.5rem]">
      <Container>
        <div className="flex items-center gap-3">
          <StarMark className="text-ivory/70" />
          <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-ivory/60">
            {cta.eyebrow}
          </p>
        </div>

        <h2 className="mt-6 max-w-[16ch] font-sans text-display font-medium text-ivory">
          {cta.titleBefore}
          <em className="font-serif text-[1.08em] font-normal italic">
            {cta.titleAccent}
          </em>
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
