import type { Metadata } from "next";
import { CarePage } from "@/components/care/CarePage";
import { careContent } from "@/content/care";

export const metadata: Metadata = {
  title: careContent.meta.title,
  description: careContent.meta.description,
};

export default function Page() {
  return <CarePage />;
}
