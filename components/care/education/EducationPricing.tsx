import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { childbirthEducationContent } from "@/content/childbirth-education";
import { formatUsd } from "@/lib/format";

export function EducationPricing() {
  const { pricing, coaching } = childbirthEducationContent;

  return (
    <Section id={pricing.id} className="border-t border-ink/10">
      <Container>
        <h2 className="max-w-[18ch] font-sans text-display font-medium text-ink">
          {pricing.title}
        </h2>
        <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink/70">
          {pricing.supporting}
        </p>

        <div className="mt-8 max-w-3xl border-t border-oat">
          <div className="grid grid-cols-[1fr_auto] items-end gap-4 border-b border-oat py-5">
            <p className="font-sans text-base text-ink/70">Session</p>
            <div className="text-right">
              <p className="font-sans text-[1.625rem] font-medium leading-none tracking-[-0.03em] text-ink tabular-nums md:text-[2.25rem]">
                {formatUsd(coaching.sessionPrice)}
              </p>
              <p className="mt-2 font-sans text-sm tracking-[-0.01em] text-ink/55">
                per session
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Button href={coaching.cta.href} withArrow>
            {coaching.cta.label}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
