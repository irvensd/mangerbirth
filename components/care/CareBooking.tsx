import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { careContent } from "@/content/care";

export function CareBooking() {
  const { booking } = careContent;

  return (
    <Section id="booking" className="border-t border-ink/10">
      <Container>
        <Eyebrow>{booking.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-sans text-display font-medium text-ink">
          {booking.title}
        </h2>

        <ol className="mt-8 max-w-2xl border-t border-ink/15">
          {booking.items.map((item, index) => (
            <li
              key={item}
              className="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-4 border-b border-ink/15 py-5"
            >
              <span className="font-sans text-[0.75rem] tracking-[0.18em] text-aubergine">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="font-sans text-base tracking-[-0.01em] text-ink">
                {item}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
