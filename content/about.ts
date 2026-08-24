/**
 * About-page copy. Only confirmed biographical details belong here.
 *
 * TODO: Replace founder portrait src in content/images.ts when supplied.
 * TODO: Expand credentials when additional certifications are confirmed.
 */

export const aboutContent = {
  meta: {
    title: "About",
    description:
      "Meet Jenee, a licensed midwife serving families in New Jersey.",
  },
  hero: {
    eyebrow: "Meet Jenee",
    headlineBefore: "Care grounded in knowledge. Centered on ",
    headlineAccent: "you.",
    metadata: [
      { label: "Roots", value: "St. Lucia" },
      { label: "Practice", value: "New Jersey" },
    ],
  },
  intro: {
    heading: "Jenee",
    paragraphs: [
      "Jenee is a licensed midwife serving families in New Jersey. She is also known as BirthJen.",
      "A native of St. Lucia, she offers maternal care with professional skill and a personal, unhurried presence.",
    ],
  },
  why: {
    eyebrow: "Purpose",
    title: "Why this work matters",
    paragraphs: [
      "Her journey into birth work was influenced by awareness of the maternal-health crisis, and by the importance of culturally competent care, particularly for women of color.",
      "The work is focused on education, guidance, informed decision-making, and support — so families can be heard and understand their options.",
    ],
  },
  approach: {
    eyebrow: "Care",
    title: "A whole-person approach",
    introduction:
      "Care that considers physical, emotional, and spiritual dimensions.",
    dimensions: [
      { number: "01", title: "Physical" },
      { number: "02", title: "Emotional" },
      { number: "03", title: "Spiritual" },
    ],
  },
  values: {
    eyebrow: "Presence",
    items: [
      {
        title: "Education",
        body: "Guidance and informed decision-making.",
      },
      {
        title: "Compassion",
        body: "A personal, unhurried presence.",
      },
      {
        title: "Trust",
        body: "Being heard, and understanding options.",
      },
      {
        title: "Support",
        body: "Care through pregnancy, birth, and postpartum.",
      },
    ],
  },
  credentials: {
    eyebrow: "Practice",
    title: "Credentials",
    items: [
      {
        label: "Licensed Midwife — New Jersey",
      },
      {
        label: "Certified Professional Midwife (CPM)",
      },
    ],
  },
  cta: {
    eyebrow: "Begin",
    titleBefore: "Care should make room for ",
    titleAccent: "you.",
    body: "Explore care, or book a visit to talk through the support that fits this season.",
    primaryCta: { label: "Book a Visit", href: "/book" },
    secondaryCta: { label: "Explore Care", href: "/#care-paths" },
  },
} as const;

export type AboutCredential = (typeof aboutContent.credentials.items)[number];
