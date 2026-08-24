import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { homeContent } from "@/content/home";

export function NurturePreview() {
  const { nurture } = homeContent;

  return (
    <Section id="nurture">
      <Container>
        <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-aubergine">
          {nurture.eyebrow}
        </p>
        <h2 className="mt-4 max-w-[16ch] font-sans text-display font-medium text-ink">
          {nurture.title}
        </h2>
        <p className="mt-5 max-w-[54ch] text-sm leading-relaxed text-ink/70">
          {nurture.body}
        </p>
        <div className="mt-8">
          <TextLink href={nurture.cta.href}>{nurture.cta.label}</TextLink>
        </div>
      </Container>
    </Section>
  );
}
