import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { StarMark } from "@/components/ui/StarMark";
import { careContent } from "@/content/care";

export function CareArea() {
  const { area } = careContent;

  return (
    <Section id="service-area" tone="aubergine">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <StarMark className="h-3.5 w-3.5 text-ivory/80" />
              <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-ivory/70">
                {area.eyebrow}
              </p>
            </div>
            <h2 className="mt-6 max-w-[12ch] font-sans text-display font-medium text-ivory">
              {area.title}
            </h2>
          </div>

          <dl className="grid gap-8 lg:col-span-7 lg:col-start-6">
            {area.items.map((item) => (
              <div key={item.title} className="border-t border-ivory/20 pt-6 first:border-t-0 first:pt-0">
                <dt className="font-sans text-lg font-medium tracking-[-0.02em] text-ivory">
                  {item.title}
                </dt>
                <dd className="mt-3 max-w-[54ch] text-base leading-relaxed text-ivory/80 md:text-[1.0625rem]">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
