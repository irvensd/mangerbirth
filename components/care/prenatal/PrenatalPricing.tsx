import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { prenatalPostpartumContent } from "@/content/prenatal-postpartum";
import { formatUsd } from "@/lib/format";

export function PrenatalPricing() {
  const { pricing } = prenatalPostpartumContent;

  return (
    <Section id={pricing.id} className="border-t border-ink/10">
      <Container>
        <h2 className="max-w-[18ch] font-sans text-display font-medium text-ink">
          {pricing.title}
        </h2>

        <div className="mt-8 divide-y divide-oat md:mt-10">
          {pricing.offerings.map((offering) => {
            const headingId = `pricing-${offering.id}`;

            return (
              <article
                key={offering.id}
                aria-labelledby={headingId}
                className="py-6 first:pt-0 last:pb-0 md:py-8"
              >
                <h3
                  id={headingId}
                  className="font-sans text-[1.3125rem] font-medium tracking-[-0.03em] text-ink md:text-[1.75rem]"
                >
                  {offering.name}
                </h3>
                {"composition" in offering ? (
                  <p className="mt-2 font-sans text-base font-medium tracking-[-0.01em] text-ink md:text-lg">
                    {offering.composition}
                  </p>
                ) : null}
                <p className="mt-2 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink/70 md:text-[1.0625rem]">
                  {offering.description}
                </p>
                <dl className="mt-3 md:mt-4">
                  {offering.rows.map((row) => (
                    <div
                      key={`${offering.id}-${row.label ?? "price"}-${row.amount}`}
                      className="grid min-h-12 grid-cols-[1fr_auto] items-center gap-4 border-b border-oat/80 last:border-b-0"
                    >
                      <dt className="font-sans text-base text-ink/70">
                        {row.label ?? (
                          <span className="sr-only">{`${offering.name} price`}</span>
                        )}
                      </dt>
                      <dd className="text-right font-sans text-[1.375rem] font-medium leading-none tracking-[-0.03em] text-ink tabular-nums md:text-[2rem]">
                        {formatUsd(row.amount)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            );
          })}
        </div>

        <div className="mt-8 md:mt-10">
          <Button href={pricing.cta.href} withArrow>
            {pricing.cta.label}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
