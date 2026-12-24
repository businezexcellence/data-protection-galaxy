// app/authors/[slug]/layout.tsx
// Metadata and Person schema are built per author, so every profile has its own title, canonical URL and schema.
import type { Metadata } from "next";
import { fitTitle } from "@/lib/seo-title";

import { SITE_URL } from "@/lib/constants";
import { authorId } from "@/lib/seo";
import { getAuthorById } from "@/data/authors";

const SHILPI = "shilpi-kulshrestha";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorById(slug);
  if (!author) return {};

  const isShilpi = slug === SHILPI;
  const title = isShilpi
    ? "Shilpi Kulshrestha — Founder & Data Protection Expert"
    : `${author.name} — ${author.role}`;
  const description = isShilpi
    ? "Shilpi Kulshrestha, CS and LLB, is a corporate lawyer with 10+ years in data protection, company law and DPDP Act compliance. Founder of Legal Galaxy."
    : author.bio.length > 155
      ? `${author.bio.slice(0, 152).replace(/\s+\S*$/, "")}…`
      : author.bio;
  const url = `${SITE_URL}/authors/${slug}`;
  const images = author.image
    ? [{ url: author.image, width: 1200, height: 630, alt: author.name }]
    : undefined;

  return {
    title: fitTitle(title, `${author.name} — ${author.role.split(" — ")[0]}`, author.name),
    description,
    keywords: isShilpi
      ? [
          "Shilpi Kulshrestha",
          "data protection expert India",
          "DPDPA expert",
          "corporate lawyer India",
          "privacy lawyer",
          "BusinezExcellence founder",
        ]
      : [author.name, ...(author.knowsAbout ?? [])],
    authors: [{ name: author.name }],
    alternates: { canonical: `/authors/${slug}` },
    openGraph: {
      type: "profile",
      title,
      description,
      url,
      siteName: "Legal Galaxy",
      locale: "en_IN",
      ...(images ? { images } : {}),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      ...(author.image ? { images: [author.image] } : {}),
    },
  };
}

export default async function AuthorLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthorById(slug);
  if (!author) return <>{children}</>;

  const isShilpi = slug === SHILPI;
  const personSchema = isShilpi
    ? {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": authorId(SHILPI),
        name: "Shilpi Kulshrestha",
        jobTitle: "Founder Partner, Corporate Lawyer and Company Secretary",
        worksFor: {
          "@type": "Organization",
          name: "Businezexcellence StartX LLP",
          url: SITE_URL,
        },
        url: `${SITE_URL}/authors/${SHILPI}`,
        image: `${SITE_URL}/images/profileoffounder.jpeg`,
        description:
          "Shilpi Kulshrestha is a corporate lawyer with over a decade of experience in data protection, company law, and regulatory compliance. She has advised 50+ startups and enterprises on DPDPA readiness, privacy governance, and AI compliance.",
        knowsAbout: [
          "DPDP Act 2023",
          "Data Protection",
          "Privacy Law",
          "Corporate Law",
          "AI Governance",
          "Company Secretary",
        ],
        hasCredential: author.credentials.map((name) => ({
          "@type": "EducationalOccupationalCredential",
          credentialCategory: /cs|llb/i.test(name) ? "degree" : "certification",
          name,
        })),
        ...(author.education?.length
          ? { alumniOf: author.education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })) }
          : {}),
        sameAs: [author.linkedin, "https://www.linkedin.com/company/businezexcellence-com/"].filter(Boolean),
      }
    : {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": authorId(slug),
        name: author.name,
        jobTitle: author.role,
        worksFor: {
          "@type": "Organization",
          name: "Businezexcellence StartX LLP",
          url: SITE_URL,
        },
        url: `${SITE_URL}/authors/${slug}`,
        ...(author.image ? { image: `${SITE_URL}${author.image}` } : {}),
        description: author.bio,
        ...(author.knowsAbout ? { knowsAbout: author.knowsAbout } : {}),
        ...(author.credentials.length
          ? {
              hasCredential: author.credentials.map((name) => ({
                "@type": "EducationalOccupationalCredential",
                name,
              })),
            }
          : {}),
        ...(author.education?.length
          ? { alumniOf: author.education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })) }
          : {}),
        ...(author.linkedin ? { sameAs: [author.linkedin] } : {}),
      };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      {children}
    </>
  );
}
