import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { aboutContent } from "@/content/about";

export function AboutCredentials() {
  const { credentials } = aboutContent;

  return (
    <Section id="credentials">
      <Container>
        <Eyebrow>{credentials.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-sans text-display font-medium text-ink">
          {credentials.title}
        </h2>

        <ul className="mt-8 max-w-xl border-t border-ink/15">
          {credentials.items.map((item) => (
            <li
              key={item.label}
              className="border-b border-ink/15 py-5 font-sans text-base tracking-[-0.01em] text-ink"
            >
              {item.label}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
