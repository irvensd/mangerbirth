import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { StarMark } from "@/components/ui/StarMark";
import { TextLink } from "@/components/ui/TextLink";
import { homeContent } from "@/content/home";

export function FinalCTA() {
  const { finalCta } = homeContent;

  return (
    <Section id="visit" tone="ink" padding="none" className="py-16 md:py-24 lg:py-[6.5rem]">
      <Container>
        <div className="flex items-center gap-3">
          <StarMark className="text-ivory/70" />
          <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-ivory/60">
            {finalCta.eyebrow}
          </p>
        </div>

        <h2 className="mt-6 max-w-[16ch] font-sans text-display font-medium text-ivory">
          {finalCta.titleBefore}
          <em className="font-serif text-[1.08em] font-normal italic">
            {finalCta.titleAccent}
          </em>
        </h2>
        <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-ivory/70">
          {finalCta.body}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href={finalCta.primaryCta.href} variant="light" withArrow>
            {finalCta.primaryCta.label}
          </Button>
          <TextLink href={finalCta.secondaryCta.href} tone="dark">
            {finalCta.secondaryCta.label}
          </TextLink>
        </div>
      </Container>
    </Section>
  );
}
