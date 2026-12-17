import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import StatBand from "@/components/home/StatBand";
import ServicesGrid from "@/components/home/ServicesGrid";
import MeetNickTeaser from "@/components/home/MeetNickTeaser";
import CtaBand from "@/components/home/CtaBand";

export const metadata: Metadata = {
  // `absolute`: the layout's title template does not apply to its own segment's page,
  // so without it the home tab read only "Licensed Electrician".
  title: { absolute: "Electrician in Paso Robles, CA | Hindley Electric" },
  description:
    "Hindley Electric is a licensed electrician in Paso Robles serving Atascadero, Templeton and all of SLO County: panel upgrades, EV chargers, lighting, outlets, solar repair, remodels and new construction. Call (805) 712-0234. CA Lic. #1161865.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <StatBand />
      <ServicesGrid />
      <MeetNickTeaser />
      <CtaBand />
    </>
  );
}
