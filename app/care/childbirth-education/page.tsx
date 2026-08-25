import type { Metadata } from "next";
import { EducationPage } from "@/components/care/education/EducationPage";
import { childbirthEducationContent } from "@/content/childbirth-education";

export const metadata: Metadata = {
  title: {
    absolute: childbirthEducationContent.meta.title,
  },
  description: childbirthEducationContent.meta.description,
  openGraph: {
    title: childbirthEducationContent.meta.title,
    description: childbirthEducationContent.meta.description,
  },
};

export default function Page() {
  return <EducationPage />;
}
