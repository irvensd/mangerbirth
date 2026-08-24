import type { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: aboutContent.meta.title,
  description: aboutContent.meta.description,
};

export default function Page() {
  return <AboutPage />;
}
