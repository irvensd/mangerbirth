import type { FeatureKey } from "@/content/site-config";

/**
 * Homepage copy. Temporary customer-facing language lives here until
 * client-approved writing is supplied.
 *
 * TODO: Final Jenee biography
 * TODO: Final credentials / training list
 * TODO: Final care-philosophy supporting language
 * TODO: Service pricing and detailed offering descriptions
 */
export const homeContent = {
  hero: {
    context: "Prenatal · Postpartum · Education",
    headlineBefore: "Support for pregnancy, birth & everything ",
    headlineAccent: "after.",
    lede: "Thoughtful maternal care, childbirth education and personalized support through pregnancy and postpartum.",
    primaryCta: { label: "Book a Visit", href: "/book" },
    secondaryCta: { label: "Explore Care", href: "/#care-paths" },
  },
  carePaths: {
    eyebrow: "Start here",
    title: "Find the support that fits your season.",
    description:
      "Explore care, education, and support designed for pregnancy, birth, and the weeks that follow.",
  },
  about: {
    eyebrow: "About",
    title: "Professional care, offered personally.",
    introduction:
      "The Manger Birth offers maternal care with professional skill and a personal, unhurried presence.",
    cta: { label: "Read more", href: "/about" },
  },
  philosophy: {
    eyebrow: "Approach",
    statementBefore: "A considered way of ",
    statementAccent: "caring.",
    principles: [
      {
        number: "01",
        title: "Evidence-informed",
      },
      {
        number: "02",
        title: "Whole-person",
      },
      {
        number: "03",
        title: "Thoughtfully personal",
      },
    ],
  },
  prenatal: {
    eyebrow: "01 / Care",
    title: "Continuity through pregnancy and after.",
    body: "Personalized prenatal and postpartum support designed to offer guidance, preparation, and continuity throughout this season.",
    cta: { label: "Explore this path", href: "/care/prenatal-postpartum" },
  },
  education: {
    eyebrow: "02 / Education",
    title: "Preparation with room to ask questions.",
    body: "Practical childbirth education designed to help you prepare, ask questions, and approach birth with greater understanding.",
    cta: { label: "Explore education", href: "/care/childbirth-education" },
  },
  birthSupport: {
    eyebrow: "Birth Support Network",
    title: "A dedicated path for doula matching.",
    body: "A separate path for connecting with a doula through the Birth Support Network.",
    cta: { label: "Learn about birth support", href: "/birth-support" },
  },
  testimonials: {
    eyebrow: "Reflections",
    title: "Words from families.",
  },
  nurture: {
    eyebrow: "Nurture Shop",
    title: "Objects and resources for the care journey.",
    body: "A small collection of digital and physical offerings for pregnancy, birth, and postpartum.",
    cta: { label: "Visit the shop", href: "/nurture" },
  },
  finalCta: {
    eyebrow: "Begin",
    titleBefore: "When you are ready, we will meet you ",
    titleAccent: "there.",
    body: "Book a visit to talk through the support that fits this season.",
    primaryCta: { label: "Book a Visit", href: "/book" },
    secondaryCta: { label: "Get in Touch", href: "/contact" },
  },
} as const;

export type HomeSectionId =
  | "hero"
  | "care-paths"
  | "about"
  | "philosophy"
  | "prenatal-postpartum"
  | "childbirth-education"
  | "birth-support"
  | "testimonials"
  | "nurture"
  | "final-cta";

export type HomeSection = {
  id: HomeSectionId;
  feature?: FeatureKey;
};

export const homeSections: HomeSection[] = [
  { id: "hero" },
  { id: "care-paths" },
  { id: "philosophy" },
  { id: "about" },
  { id: "prenatal-postpartum" },
  { id: "childbirth-education" },
  { id: "birth-support", feature: "birthSupportNetwork" },
  { id: "testimonials", feature: "testimonials" },
  { id: "nurture", feature: "nurtureShop" },
  { id: "final-cta" },
];
