import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { countries } from "@/data/countries";

export const metadata: Metadata = {
  title: {
    absolute: "DPDP Act Compliance India: Free Scorecard & Course | Legal Galaxy",
  },
  description:
    "Master India's DPDP Act 2023 with a free compliance scorecard, 20-module course, policy templates and AI governance tools for businesses and DPOs.",
  alternates: { canonical: "/" },
};

export default function Page() {
  // Pass only the number; importing the country data in the client would ship ~2 MB to every visitor.
  return <HomeClient countryCount={countries.length} />;
}