import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { childbirthEducationContent } from "@/content/childbirth-education";

export function EducationVideoCourse() {
  const { videoCourse, topics } = childbirthEducationContent;

  return (
    <Section id={videoCourse.id} tone="aubergine">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-sans text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ivory md:text-[0.8125rem] md:tracking-[0.18em]">
              {videoCourse.statusLabel}
            </p>
            <h2 className="mt-4 max-w-[12ch] font-sans text-display font-medium text-ivory">
              {videoCourse.title}
            </h2>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-ivory/80">
              {videoCourse.body}
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-ivory/70">
              {videoCourse.plannedLabel}
            </p>
            <ul className="mt-5 border-t border-ivory/20">
              {topics.items.map((item) => (
                <li
                  key={item.title}
                  className="border-b border-ivory/20 py-3 text-base text-ivory"
                >
                  {item.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
