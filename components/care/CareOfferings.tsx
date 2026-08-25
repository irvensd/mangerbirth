import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { careContent } from "@/content/care";

export function CareOfferings() {
  const { offerings } = careContent;

  return (
    <Section id="whats-included">
      <Container>
        <Eyebrow>{offerings.eyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-[16ch] font-sans text-display font-medium text-ink">
          {offerings.title}
        </h2>

        <div className="mt-10 grid gap-0 border-t border-ink/15 md:grid-cols-2">
          {offerings.tracks.map((track) => (
            <article
              key={track.id}
              className="border-ink/15 py-8 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0"
            >
              <span className="font-sans text-[0.75rem] tracking-[0.18em] text-aubergine">
                {track.number}
              </span>
              <h3 className="mt-4 font-sans text-lg font-medium tracking-[-0.02em] text-ink">
                {track.title}
              </h3>
              {track.note ? (
                <p className="mt-2 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink/55">
                  {track.note}
                </p>
              ) : null}
              <ul className="mt-6 flex flex-col gap-3">
                {track.items.map((item) => (
                  <li
                    key={item}
                    className="border-t border-ink/10 pt-3 text-sm leading-relaxed text-ink/75 first:border-t-0 first:pt-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
