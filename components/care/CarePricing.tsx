import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { careContent } from "@/content/care";

export function CarePricing() {
  const { pricing } = careContent;

  return (
    <Section id="investment">
      <Container>
        <Eyebrow>{pricing.eyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-[16ch] font-sans text-display font-medium text-ink">
          {pricing.title}
        </h2>

        <ol className="mt-8 border-t border-ink/15">
          {pricing.packages.map((item) => (
            <li
              key={item.id}
              className="grid gap-4 border-b border-ink/15 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-8"
            >
              <div className="md:col-span-6">
                <h3 className="font-sans text-2xl font-medium tracking-[-0.03em] text-ink md:text-3xl">
                  {item.name}
                  <em className="font-serif text-[1.08em] font-normal italic text-aubergine">
                    .
                  </em>
                </h3>
                <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-ink/70">
                  {item.detail}
                </p>
              </div>
              <dl className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2 md:col-span-5 md:col-start-8 md:justify-end">
                {item.rates.map((rate) => (
                  <div
                    key={`${item.id}-${rate.label}`}
                    className="flex items-baseline justify-between gap-4 sm:justify-start sm:gap-3"
                  >
                    <dt className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink/55">
                      {rate.label}
                    </dt>
                    <dd className="font-sans text-base font-medium tracking-[-0.02em] text-ink">
                      {rate.amount}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-4 border border-ink/15 p-6 md:grid-cols-12 md:items-baseline md:gap-8 md:p-8">
          <div className="md:col-span-6">
            <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-aubergine">
              Open worldwide
            </p>
            <h3 className="mt-3 font-sans text-2xl font-medium tracking-[-0.03em] text-ink md:text-3xl">
              {pricing.coaching.name}
              <em className="font-serif text-[1.08em] font-normal italic text-aubergine">
                .
              </em>
            </h3>
            <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-ink/70">
              {pricing.coaching.detail}
            </p>
          </div>
          <p className="font-sans text-base font-medium tracking-[-0.02em] text-ink md:col-span-5 md:col-start-8 md:justify-self-end">
            {pricing.coaching.amount}{" "}
            <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink/55">
              {pricing.coaching.unit}
            </span>
          </p>
        </div>
      </Container>
    </Section>
  );
}
