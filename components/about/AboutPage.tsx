import { AboutApproach } from "@/components/about/AboutApproach";
import { AboutCredentials } from "@/components/about/AboutCredentials";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutIntro } from "@/components/about/AboutIntro";
import { AboutValues } from "@/components/about/AboutValues";
import { AboutWhy } from "@/components/about/AboutWhy";

export function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutIntro />
      <AboutWhy />
      <AboutApproach />
      <AboutValues />
      <AboutCredentials />
      <AboutCta />
    </>
  );
}
