import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { prenatalPostpartumContent } from "@/content/prenatal-postpartum";

export function PrenatalBookingPolicy() {
  const { booking } = prenatalPostpartumContent;

  return (
    <Section id="booking" padding="compact">
      <Container>
        <Eyebrow>{booking.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-sans text-display font-medium text-ink">
          {booking.title}
        </h2>
        <ul className="mt-8 grid border-t border-ink/15 md:grid-cols-3">
          {booking.terms.map((term) => (
            <li
              key={term.value}
              className="border-b border-ink/15 py-5 last:border-b-0 md:border-b-0 md:border-l md:px-8 md:py-6 md:first:border-l-0 md:first:pl-0"
            >
              <p className="font-sans text-[1.375rem] font-medium uppercase tracking-[-0.02em] text-ink md:text-[1.75rem]">
                {term.value}
              </p>
              <p className="mt-2 max-w-[18ch] text-sm leading-relaxed text-ink/70 md:text-base">
                {term.detail}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-ink/70">
          {booking.supporting}
        </p>
      </Container>
    </Section>
  );
}
