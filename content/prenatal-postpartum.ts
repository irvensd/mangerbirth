/**
 * Prenatal + postpartum service copy and confirmed commercial details.
 *
 * TODO: Confirm the exact North Jersey in-person service radius.
 * TODO: Confirm whether Full Concierge Support pricing differs by visit format.
 * TODO: Confirm how the 50% deposit applies to multi-visit package bookings.
 * TODO: Confirm Birth Prep Coaching bundle pricing and session counts.
 * TODO: Add a dedicated 1:1 Birth Prep Coaching route when that page is built.
 */

import { primaryCta } from "@/content/navigation";

export const prenatalPostpartumContent = {
  meta: {
    title: "Prenatal & Postpartum Support",
    description:
      "Prenatal and postpartum support for New Jersey clients, available through telehealth and in-person visits in North Jersey.",
  },
  hero: {
    eyebrow: "Prenatal + Postpartum",
    headlineBefore: "More room for questions, preparation, and ",
    headlineAccent: "support.",
    lede: "Additional prenatal and postpartum support designed to work alongside your existing maternity care, with time for monitoring, education, preparation, and questions.",
    primaryCta: { label: "Book a Visit", href: primaryCta.href },
    secondaryCta: { label: "View Pricing", href: "#pricing" },
  },
  complement: {
    title: "Designed to complement your existing maternity care.",
    body: "Prenatal and postpartum visits with The Manger Birth provide additional monitoring, education, preparation, and support alongside your primary maternity provider. Your primary provider remains responsible for your delivery care.",
  },
  availability: {
    title: "Where Care Is Available",
    items: [
      {
        label: "Telehealth",
        service: "Prenatal + Postpartum Care",
        place: "New Jersey clients",
      },
      {
        label: "In Person",
        service: "Prenatal + Postpartum Care",
        place: "North Jersey",
      },
      {
        label: "1:1 Birth Prep Coaching",
        service: "Virtual",
        place: "Worldwide",
      },
      {
        label: "Childbirth Education",
        service: "Online",
        place: "Worldwide",
      },
    ],
  },
  prenatal: {
    eyebrow: "Prenatal",
    title: "Support with more time to ask, understand, and prepare.",
    introduction:
      "Prenatal visits provide additional support alongside the client's existing OB or maternity provider.",
    includes: [
      "Vital signs",
      "Fetal heart tones",
      "Lab review and education",
      "Nutrition guidance",
      "Birth-preparation guidance",
    ],
  },
  postpartum: {
    eyebrow: "Postpartum",
    title: "Care continues after birth.",
    through: "Through 12 weeks postpartum",
    includes: [
      "Physical recovery check",
      "Postpartum depression screening",
      "Feeding support",
      "Newborn wellness discussion",
    ],
  },
  visits: {
    title: "What a visit looks like",
    format:
      "Visits may be virtual or in person based on service availability and client preference.",
    items: [
      { label: "Initial Visit", duration: "45–60 minutes" },
      { label: "Follow-Up Visit", duration: "30–45 minutes" },
    ],
  },
  pricing: {
    id: "pricing",
    title: "Choose the level of support that fits your season.",
    cta: { label: "Book a Visit", href: primaryCta.href },
    offerings: [
      {
        id: "single",
        name: "Single Visit",
        description:
          "In-person visits are available in North Jersey.",
        rows: [
          { label: "Telehealth", amount: 125 },
          { label: "In Person", amount: 150 },
        ],
      },
      {
        id: "trimester-essentials",
        name: "Trimester Essentials",
        composition: "3 prenatal visits + 1 postpartum visit",
        description:
          "Support at key points throughout pregnancy with one postpartum visit included.",
        rows: [
          { label: "Telehealth", amount: 450 },
          { label: "In Person", amount: 550 },
        ],
      },
      {
        id: "comprehensive",
        name: "Comprehensive Support",
        composition: "6 prenatal visits + 2 postpartum visits",
        description:
          "More consistent support throughout pregnancy with continued postpartum care.",
        rows: [
          { label: "Telehealth", amount: 850 },
          { label: "In Person", amount: 980 },
        ],
      },
      {
        id: "concierge",
        name: "Full Concierge Support",
        composition: "Approximately 12–14 prenatal visits + 3 postpartum visits",
        description:
          "Designed for clients who want more frequent support throughout pregnancy and into postpartum while continuing care with their primary maternity provider.",
        rows: [{ label: null, amount: 2400 }],
      },
    ],
  },
  booking: {
    eyebrow: "Booking",
    title: "Planning your visit",
    terms: [
      { value: "50%", detail: "Deposit to reserve" },
      { value: "24 hours", detail: "Notice to cancel or reschedule" },
      { value: "No-shows", detail: "Deposit forfeited" },
    ],
    supporting: "The remaining balance is due at the visit.",
  },
  coaching: {
    eyebrow: "1:1 Birth Prep",
    title: "Not in New Jersey? You can still work with Jenee.",
    body: "1:1 Birth Prep Coaching is available virtually to clients anywhere in the world.",
    priceLabel: "$110 / session",
    supporting: "Available as a single session or a small bundle.",
    cta: {
      label: "Explore Birth Prep Coaching",
      href: "/care/childbirth-education",
    },
  },
  faq: {
    title: "Questions",
    items: [
      {
        question: "Does this replace my OB or maternity provider?",
        answer:
          "No. Prenatal and postpartum support through The Manger Birth is designed to complement your existing maternity care. Your primary maternity provider remains responsible for delivery care.",
      },
      {
        question: "Can I book telehealth if I live outside New Jersey?",
        answer:
          "Clinical prenatal and postpartum telehealth visits are currently available to New Jersey clients only. 1:1 Birth Prep Coaching and childbirth education are available worldwide.",
      },
      {
        question: "Where are in-person visits available?",
        answer:
          "In-person prenatal and postpartum visits are currently available in North Jersey.",
      },
      {
        question: "How long are visits?",
        answer:
          "Initial visits are 45–60 minutes. Follow-up visits are 30–45 minutes.",
      },
      {
        question: "How long is postpartum support available?",
        answer:
          "Postpartum support is available through 12 weeks postpartum.",
      },
      {
        question: "Can I choose virtual or in-person?",
        answer:
          "Yes, when you are eligible for both formats. Clinical in-person visits are currently available in North Jersey, while telehealth clinical visits are available throughout New Jersey.",
      },
      {
        question: "What is required to reserve my appointment?",
        answer:
          "A 50% deposit is required to hold the appointment. The remaining balance is due at the visit.",
      },
      {
        question: "What is the cancellation policy?",
        answer:
          "At least 24 hours' notice is required to cancel or reschedule. No-shows forfeit the deposit.",
      },
    ],
  },
  cta: {
    title: "Ready for more support through pregnancy and postpartum?",
    body: "Schedule a visit and choose the level of support that fits this season.",
    primaryCta: { label: "Book a Visit", href: primaryCta.href },
    secondaryCta: { label: "Get in Touch", href: "/contact" },
  },
} as const;
