import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { StarMark } from "@/components/ui/StarMark";
import { homeContent } from "@/content/home";

export function CarePhilosophy() {
  const { philosophy } = homeContent;

  return (
    <Section id="philosophy" tone="aubergine">
      <Container>
        <div className="flex items-center gap-3">
          <StarMark className="h-3.5 w-3.5 text-ivory/80" />
          <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-ivory/70">
            {philosophy.eyebrow}
          </p>
        </div>

        <h2 className="mt-7 max-w-[16ch] font-sans text-display font-medium text-ivory md:mt-8">
          {philosophy.statementBefore}
          <em className="font-serif text-[1.08em] font-normal italic">
            {philosophy.statementAccent}
          </em>
        </h2>

        <ol className="mt-10 grid gap-0 border-t border-ivory/20 md:mt-14 md:grid-cols-3">
          {philosophy.principles.map((principle) => (
            <li
              key={principle.number}
              className="border-ivory/20 py-7 md:border-l md:px-8 md:py-8 md:first:border-l-0 md:first:pl-0"
            >
              <span className="font-sans text-[0.75rem] tracking-[0.18em] text-ivory/55">
                {principle.number}
              </span>
              <h3 className="mt-4 font-sans text-lg font-medium tracking-[-0.02em] text-ivory">
                {principle.title}
              </h3>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
