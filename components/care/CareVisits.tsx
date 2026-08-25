import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { careContent } from "@/content/care";

export function CareVisits() {
  const { visits } = careContent;

  return (
    <Section id="visit-length" className="border-t border-ink/10">
      <Container>
        <Eyebrow>{visits.eyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-[16ch] font-sans text-display font-medium text-ink">
          {visits.title}
        </h2>

        <dl className="mt-10 grid gap-0 border-t border-ink/15 md:grid-cols-3">
          {visits.items.map((item) => (
            <div
              key={item.label}
              className="border-ink/15 py-7 md:border-l md:px-8 md:py-8 md:first:border-l-0 md:first:pl-0"
            >
              <dt className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-aubergine">
                {item.label}
              </dt>
              <dd className="mt-4 font-sans text-lg font-medium tracking-[-0.02em] text-ink">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
