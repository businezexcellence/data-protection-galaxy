import type { Metadata } from "next";
import Link from 'next/link';
import { ArrowLeft, BookOpen, FileText, Users, HelpCircle, Video, Link2, ChevronRight } from 'lucide-react';
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/constants";
import { ORG_REF } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Data Protection Resources | DPDP Act 2023",
  description: "Essential resources for data protection compliance under India's Digital Personal Data Protection Act 2023.",
  alternates: { canonical: "/resources" },
  openGraph: {
    type: "website",
    title: "Data Protection Resources | DPDP Act 2023 | Legal Galaxy",
    description: "Essential resources for data protection compliance under India's Digital Personal Data Protection Act 2023.",
    url: "/resources",
    siteName: "Legal Galaxy",
    locale: "en_IN",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Data Protection Resources | DPDP Act 2023" }],
  },
  twitter: { card: "summary_large_image", title: "Data Protection Resources | DPDP Act 2023", description: "Essential resources for data protection compliance under India's Digital Personal Data Protection Act 2023.", images: ["/images/og-cover.jpg"] },
};

export default function ResourcesPage() {
  const resources = [
    {
      icon: BookOpen,
      title: 'Privacy Guides',
      description: 'In-depth guides to the DPDP Act, GDPR, CCPA, cross-border transfers, DPIAs and the DPO role, with official sources.',
      slug: 'guides'
    },
    {
      icon: FileText,
      title: 'Insights',
      description: 'Analysis of new rules, Board developments and practical compliance questions.',
      slug: '/insight'
    },
    { 
      icon: FileText, 
      title: 'Guidelines & Circulars', 
      description: 'Official guidelines and circulars issued by the Data Protection Board.',
      slug: 'guidelines'
    },
    { 
      icon: BookOpen, 
      title: 'Forms & Templates', 
      description: 'Standard forms and templates for data protection compliance.',
      slug: 'forms'
    },
    { 
      icon: Users, 
      title: 'Case Studies', 
      description: 'Client case studies and illustrative scenarios on data protection and compliance.',
      slug: 'case-studies'
    },
    { 
      icon: HelpCircle, 
      title: 'FAQs', 
      description: 'Frequently asked questions about the DPDP Act 2023.',
      slug: 'faqs'
    },
    { 
      icon: BookOpen, 
      title: 'Glossary', 
      description: 'A–Z definitions of DPDP Act, privacy and AI governance terms.',
      slug: '/glossary'
    },
    { 
      icon: Video, 
      title: 'Training Material', 
      description: 'Training materials and resources for data protection awareness.',
      slug: 'training'
    },
    { 
      icon: Link2, 
      title: 'External Links', 
      description: 'Links to relevant laws, regulations, and official websites.',
      slug: 'links'
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Data Protection Resources",
    url: `${SITE_URL}/resources`,
    publisher: ORG_REF,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: resources.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.title,
        url: r.slug.startsWith('/') ? `${SITE_URL}${r.slug}` : `${SITE_URL}/resources/${r.slug}`,
      })),
    },
  };

  return (
    <main className="min-h-screen text-white px-4 pt-28 md:pt-32 pb-16 relative overflow-hidden">
      <JsonLd data={schema} />
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/home1.webp')" }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <Link href="/galaxy" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Galaxy
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Resources</h1>
        <p className="text-gray-300 text-lg max-w-3xl mb-4">Essential resources for data protection compliance under the DPDP Act 2023.</p>
        <p className="text-gray-400 max-w-3xl mb-4 leading-relaxed">
          Everything here is free. Start with the{" "}
          <Link href="/resources/guides/dpdpa-2023-complete-guide" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">DPDP Act 2023 complete guide</Link>
          {" "}for the law in one place, check your readiness with the{" "}
          <Link href="/scorecard" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">DPDPA readiness assessment</Link>
          , and look up any term in the{" "}
          <Link href="/glossary" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">glossary</Link>.
          Our guides and insights cite the official Act, the DPDP Rules 2025 and regulator publications, and are reviewed when the law changes.
        </p>
        <p className="text-gray-400 max-w-3xl mb-12 leading-relaxed">
          Teams can learn the Act lesson by lesson in the free{" "}
          <Link href="/certificate-course" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">DPDPA certificate course</Link>
          , and compliance leads can draft notices and policies with the{" "}
          <Link href="/generator" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">document generator</Link>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={index}
                href={item.slug.startsWith('/') ? item.slug : `/resources/${item.slug}`}
                className="group bg-white/10 border border-white/20 rounded-2xl backdrop-blur-sm p-6 hover:bg-white/20 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all">
                    {item.title}
                  </h3>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0 ml-2 mt-1" />
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mt-2">{item.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
