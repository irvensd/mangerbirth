import type { Metadata } from "next";
import { PrenatalPage } from "@/components/care/prenatal/PrenatalPage";
import { prenatalPostpartumContent } from "@/content/prenatal-postpartum";

export const metadata: Metadata = {
  title: prenatalPostpartumContent.meta.title,
  description: prenatalPostpartumContent.meta.description,
  openGraph: {
    title: prenatalPostpartumContent.meta.title,
    description: prenatalPostpartumContent.meta.description,
  },
};

export default function Page() {
  return <PrenatalPage />;
}
