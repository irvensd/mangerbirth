import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { prenatalPostpartumContent } from "@/content/prenatal-postpartum";

function durationShortLabel(duration: string) {
  return duration.replace(/ minutes$/i, " min");
}

export function PrenatalVisitExperience() {
  const { visits } = prenatalPostpartumContent;

  return (
    <Section id="visit-experience">
      <Container>
        <h2 className="max-w-[16ch] font-sans text-display font-medium text-ink">
          {visits.title}
        </h2>
        <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-ink/70">
          {visits.format}
        </p>

        <dl className="mt-8 grid border-t border-ink/15 sm:grid-cols-2">
          {visits.items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col-reverse border-b border-ink/15 py-6 last:border-b-0 sm:border-b-0 sm:border-l sm:px-8 sm:py-7 sm:first:border-l-0 sm:first:pl-0"
            >
              <dt className="mt-2 font-sans text-[0.75rem] font-medium uppercase tracking-[0.18em] text-ink/70">
                {item.label}
              </dt>
              <dd className="font-sans text-[1.375rem] font-medium tracking-[-0.03em] text-ink md:text-[1.875rem]">
                <span aria-hidden="true" className="uppercase">
                  {durationShortLabel(item.duration)}
                </span>
                <span className="sr-only">{item.duration}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
