/**
 * Care-page copy. Only confirmed service details belong here.
 *
 * TODO: Confirm whether Full Concierge Support has separate telehealth
 * and in-person rates.
 * TODO: Confirm Birth Prep Coaching bundle sizes and pricing.
 * TODO: Add childbirth-course pricing when the education page is written.
 */

export const careContent = {
  meta: {
    title: "Prenatal & Postpartum Care",
    description:
      "Prenatal and postpartum support for New Jersey clients, with in-person visits in north Jersey and telehealth statewide. Birth prep coaching is open worldwide.",
  },
  hero: {
    eyebrow: "Prenatal + Postpartum",
    headlineBefore: "Support alongside your ",
    headlineAccent: "provider.",
    metadata: [
      { label: "Clinical visits", value: "New Jersey" },
      { label: "In person", value: "North Jersey" },
      { label: "Coaching", value: "Worldwide" },
    ],
  },
  intro: {
    heading: "How this care works",
    paragraphs: [
      "These visits are support alongside your OB — not a replacement. You keep your primary provider for delivery.",
      "Choose telehealth or in-person care for each visit.",
    ],
  },
  area: {
    eyebrow: "Service area",
    title: "Where this care is offered",
    items: [
      {
        title: "Clinical visits",
        body: "Prenatal and postpartum visits are for New Jersey clients only, including telehealth. In-person visits are in north Jersey.",
      },
      {
        title: "Birth prep and education",
        body: "1:1 Birth Prep Coaching and the childbirth course are open to anyone, anywhere — with no state or country limit.",
      },
    ],
  },
  offerings: {
    eyebrow: "What's included",
    title: "Prenatal and postpartum support",
    tracks: [
      {
        id: "prenatal",
        number: "01",
        title: "Prenatal",
        note: null,
        items: [
          "Vitals",
          "Fetal heart tones",
          "Lab review and education",
          "Nutrition and birth-prep guidance",
        ],
      },
      {
        id: "postpartum",
        number: "02",
        title: "Postpartum",
        note: "Through 12 weeks postpartum",
        items: [
          "Physical recovery check",
          "Postpartum depression (PPD) screening",
          "Feeding support",
          "Newborn wellness discussion",
        ],
      },
    ],
  },
  visits: {
    eyebrow: "Visits",
    title: "Length and format",
    items: [
      { label: "Initial visit", value: "45–60 minutes" },
      { label: "Follow-up visits", value: "30–45 minutes" },
      { label: "Format", value: "Telehealth or in person, your choice" },
    ],
  },
  pricing: {
    eyebrow: "Investment",
    title: "Packages and visits",
    packages: [
      {
        id: "single",
        name: "Single visit",
        detail: "Flat rate within the service radius",
        rates: [
          { label: "Telehealth", amount: "$125" },
          { label: "In person", amount: "$150" },
        ],
      },
      {
        id: "trimester",
        name: "Trimester Essentials",
        detail: "3 prenatal visits + 1 postpartum visit",
        rates: [
          { label: "Telehealth", amount: "$450" },
          { label: "In person", amount: "$550" },
        ],
      },
      {
        id: "comprehensive",
        name: "Comprehensive Support",
        detail: "6 prenatal visits + 2 postpartum visits",
        rates: [
          { label: "Telehealth", amount: "$850" },
          { label: "In person", amount: "$980" },
        ],
      },
      {
        id: "concierge",
        name: "Full Concierge Support",
        detail:
          "OB-frequency visits — about 12–14 prenatal and 3 postpartum",
        rates: [{ label: "Investment", amount: "$2,400" }],
      },
    ],
    coaching: {
      name: "1:1 Birth Prep Coaching",
      detail: "Open worldwide. Book a single session or a small bundle.",
      amount: "$110",
      unit: "per session",
    },
  },
  booking: {
    eyebrow: "Booking",
    title: "How a visit is held",
    items: [
      "A 50% deposit holds your slot.",
      "The balance is due at the visit.",
      "Cancel or reschedule with 24 hours' notice.",
      "No-shows forfeit the deposit.",
    ],
  },
  cta: {
    eyebrow: "Begin",
    titleBefore: "Choose the support that fits this ",
    titleAccent: "season.",
    body: "Book a visit, or explore childbirth education if that is the next step.",
    primaryCta: { label: "Book a Visit", href: "/book" },
    secondaryCta: {
      label: "Childbirth Education",
      href: "/care/childbirth-education",
    },
  },
} as const;

export type CarePackage = (typeof careContent.pricing.packages)[number];
export type CareOfferingTrack = (typeof careContent.offerings.tracks)[number];
