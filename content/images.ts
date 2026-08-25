/**
 * Photography inventory. Files live in /public/images and can be replaced
 * in place when commissioned assets arrive.
 *
 * TODO: Founder photograph for the About section. Do not use a stock
 * portrait as a stand-in for Jenee.
 * TODO: Replace lifestyle photography with commissioned maternal images.
 */
export const siteImages = {
  heroPortrait: {
    src: "/images/hero-portrait.png",
    alt: "A pregnant person standing in natural window light.",
  },
  heroDetail: {
    src: "/images/hero-detail.png",
    alt: "Hands resting gently on a pregnant belly.",
  },
  /**
   * Set src to the commissioned file in /public/images when it arrives.
   * Do not use a stock portrait as a stand-in for Jenee.
   */
  founderPortrait: {
    src: null as string | null,
    alt: "Professional portrait of Jenee, licensed midwife at The Manger Birth.",
  },
  founderWork: {
    src: null as string | null,
    alt: "Jenee at work with a family.",
  },
  aboutScene: {
    src: "/images/prenatal.png",
    alt: "A quiet moment of maternal care at home.",
  },
  aboutDetail: {
    src: "/images/hero-detail.png",
    alt: "A close, tactile detail of pregnancy.",
  },
  prenatal: {
    src: "/images/prenatal.png",
    alt: "A parent holding a newborn in a sunlit room.",
  },
  education: {
    src: "/images/education.png",
    alt: "Two people in conversation over notes at a table.",
  },
  /**
   * Education-page hero. Distinct from prenatal/postpartum maternal imagery.
   * TODO: Replace with commissioned photography of an expecting couple
   * preparing together, or of Jenee teaching, when available.
   */
  educationHero: {
    src: "/images/education.png",
    alt: "Two people in conversation over notes at a table.",
  },
  /**
   * Coaching section. Personal, conversational context — not a course UI.
   * TODO: Replace with commissioned consultation-style photography.
   * Do not use a stock portrait as a stand-in for Jenee.
   */
  educationCoaching: {
    src: "/images/hero-portrait.png",
    alt: "A pregnant person standing in natural window light.",
  },
} as const;
