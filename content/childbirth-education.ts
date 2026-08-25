/**
 * Childbirth education and 1:1 Birth Prep Coaching copy.
 *
 * TODO: Confirm the final recorded course name.
 * TODO: Confirm the final recorded course price.
 * TODO: Confirm the final curriculum and whether topics map to separate modules.
 * TODO: Confirm approximate course length / runtime.
 * TODO: Confirm course access period.
 * TODO: Confirm the LMS / external course platform.
 * TODO: Confirm the enrollment URL.
 * TODO: Confirm downloads, workbooks, or other course resources.
 * TODO: Confirm coaching bundle structure, session counts, and pricing.
 * TODO: Confirm whether partners receive any specific access or inclusion.
 */

import { coachingCta } from "@/content/navigation";
import { formatUsd } from "@/lib/format";

const sessionPrice = 110;

export const childbirthEducationContent = {
  meta: {
    title: "Childbirth Education & Birth Prep Coaching | The Manger Birth",
    description:
      "Virtual 1:1 birth preparation coaching available worldwide, with recorded childbirth education currently in production from The Manger Birth.",
  },
  availability: "Worldwide",
  hero: {
    eyebrow: "Childbirth Education",
    headlineBefore: "Preparation with room for real ",
    headlineAccent: "questions.",
    lede: "Practical childbirth education and personalized birth preparation designed to help you understand your options, ask informed questions, and prepare for the experience ahead.",
    primaryCta: { label: coachingCta.label, href: coachingCta.href },
    secondaryCta: { label: "Explore the Video Course", href: "#video-course" },
  },
  why: {
    title: "Preparation without the overwhelm.",
    body: "Birth comes with questions. Education creates space to understand what may happen, explore your options, and prepare for decisions before you are in the middle of the moment.",
  },
  topics: {
    title: "What you’ll explore",
    intro:
      "Education is being developed around these broad subject areas. The recorded curriculum is still taking shape.",
    items: [
      {
        number: "01",
        title: "Childbirth Essentials",
        description:
          "Broad preparation for understanding labor, birth, and what to expect.",
      },
      {
        number: "02",
        title: "Comfort Techniques",
        description:
          "Preparation around comfort and coping approaches used during labor.",
      },
      {
        number: "03",
        title: "Informed Decision-Making",
        description:
          "Education designed to help clients better understand their options and ask meaningful questions.",
      },
      {
        number: "04",
        title: "Breastfeeding Readiness",
        description: "Foundational preparation for feeding after birth.",
      },
      {
        number: "05",
        title: "Newborn Care",
        description:
          "Foundational preparation for caring for a newborn in the early days.",
      },
      {
        number: "06",
        title: "Birth Preparation",
        description:
          "Practical preparation for approaching labor, birth, and the transition into postpartum.",
      },
    ],
  },
  coaching: {
    status: "available" as const,
    eyebrow: "Available Now",
    title: "Personal preparation for your questions, your plans, and your birth.",
    body: "1:1 Birth Prep Coaching offers virtual, personalized preparation for clients who want space to ask questions and focus on the areas that matter most to them.",
    format: "Virtual",
    availability: "Worldwide",
    sessionPrice,
    bundlesAvailable: true,
    bundlePrice: null,
    supporting: "Book a single session or ask about a small coaching bundle.",
    cta: { label: coachingCta.label, href: coachingCta.href },
    facts: [
      { label: "Format", value: "Virtual" },
      { label: "Availability", value: "Worldwide" },
      { label: "Session", value: formatUsd(sessionPrice) },
    ],
  },
  coachingFits: {
    title: "Sometimes you want to ask your own questions.",
    body: "Recorded education can give you a foundation. 1:1 coaching creates space to focus on your individual questions, preferences, and preparation needs.",
  },
  videoCourse: {
    id: "video-course",
    status: "in-production" as const,
    statusLabel: "Video Course — In Production",
    title: "Learn at your own pace.",
    body: "A recorded childbirth education experience is currently in production, designed to make practical birth preparation accessible wherever you are.",
    plannedLabel: "Planned education areas include:",
    availability: "Worldwide",
    format: "Recorded video",
    price: null,
    platform: null,
    enrollmentUrl: null,
  },
  worldwide: {
    title: "Birth preparation, wherever you are.",
    items: [
      {
        name: "1:1 Birth Prep Coaching",
        format: "Virtual",
        place: "Worldwide",
      },
      {
        name: "Recorded Childbirth Education",
        format: "Online",
        place: "Worldwide",
      },
    ],
    careLink: {
      label: "Explore clinical Care",
      href: "/care/prenatal-postpartum",
    },
  },
  pricing: {
    id: "pricing",
    title: "1:1 Birth Prep Coaching",
    supporting: "Available as a single session or small bundle.",
  },
  faq: {
    title: "Questions",
    items: [
      {
        question: "Is 1:1 Birth Prep Coaching available outside New Jersey?",
        answer:
          "Yes. 1:1 Birth Prep Coaching is virtual and available worldwide.",
      },
      {
        question: "How much is 1:1 Birth Prep Coaching?",
        answer: `Individual coaching sessions are ${formatUsd(sessionPrice)} each. Small bundles may also be available.`,
      },
      {
        question: "Is the recorded childbirth course available now?",
        answer:
          "Not yet. The recorded childbirth education course is currently in production.",
      },
      {
        question: "Will the course be online?",
        answer:
          "Yes. The recorded childbirth education experience is being developed as an online video course.",
      },
      {
        question: "Can I take the course if I live outside the United States?",
        answer: "Yes. Childbirth education is open worldwide.",
      },
      {
        question: "What topics will the education cover?",
        answer:
          "The education is being developed around childbirth essentials, comfort techniques, informed decision-making, breastfeeding readiness, newborn care, and birth preparation.",
      },
      {
        question:
          "Is coaching the same as prenatal clinical care?",
        answer:
          "No. Birth Prep Coaching is an educational preparation service. Clinical prenatal and postpartum care is a separate service available to eligible New Jersey clients.",
      },
    ],
  },
  cta: {
    title: "Have questions you want to work through now?",
    body: "Book a 1:1 Birth Prep Coaching session from wherever you are.",
    primaryCta: { label: coachingCta.label, href: coachingCta.href },
    secondaryCta: {
      label: "Explore Care",
      href: "/care/prenatal-postpartum",
    },
  },
} as const;
