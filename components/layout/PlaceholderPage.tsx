import { TextLink } from "@/components/ui/TextLink";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

type PlaceholderPageProps = {
  title: string;
  description?: string;
};

export function PlaceholderPage({
  title,
  description = "This page will be published in a later phase.",
}: PlaceholderPageProps) {
  return (
    <Section>
      <Container>
        <h1 className="max-w-[16ch] font-sans text-display font-medium text-ink">
          {title}
        </h1>
        <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-ink/70">
          {description}
        </p>
        <div className="mt-10">
          <TextLink href="/">Back to home</TextLink>
        </div>
      </Container>
    </Section>
  );
}
