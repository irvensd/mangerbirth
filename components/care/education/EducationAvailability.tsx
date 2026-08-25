import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { childbirthEducationContent } from "@/content/childbirth-education";

export function EducationAvailability() {
  const { worldwide } = childbirthEducationContent;

  return (
    <Section id="availability">
      <Container>
        <h2 className="max-w-[16ch] font-sans text-display font-medium text-ink">
          {worldwide.title}
        </h2>

        <ul className="mt-10 grid gap-0 border-t border-ink/15 sm:grid-cols-2">
          {worldwide.items.map((item) => (
            <li
              key={item.name}
              className="border-b border-ink/15 py-7 last:border-b-0 sm:border-l sm:border-b-0 sm:px-8 sm:first:border-l-0 sm:first:pl-0"
            >
              <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-aubergine">
                {item.name}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                {item.format}
              </p>
              <p className="mt-5 font-sans text-base font-medium tracking-[-0.02em] text-ink md:text-lg">
                {item.place}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <TextLink href={worldwide.careLink.href}>
            {worldwide.careLink.label}
          </TextLink>
        </div>
      </Container>
    </Section>
  );
}
