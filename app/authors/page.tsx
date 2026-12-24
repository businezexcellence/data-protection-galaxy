// app/authors/page.tsx
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Users, ArrowRight } from "lucide-react";
import { authors, authorInitials } from "@/data/authors";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/constants";
import { ORG_REF, authorId } from "@/lib/seo";

export const metadata = {
  title: "Our Authors: Data Protection Experts",
  description:
    "Meet the legal and privacy experts behind Legal Galaxy's DPDP Act 2023 content and resources.",
    alternates: {
    canonical: "/authors", 
  },
};

export default function AuthorsPage() {
  const authorList = Object.values(authors);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Our Authors",
    url: `${SITE_URL}/authors`,
    publisher: ORG_REF,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: authorList.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "Person", "@id": authorId(a.id), name: a.name, url: `${SITE_URL}/authors/${a.id}` },
      })),
    },
  };

  return (
    <main className="min-h-screen text-white px-4 pt-28 md:pt-32 pb-16 relative overflow-hidden">
      <JsonLd data={schema} />
      <div className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/home1.webp')" }}>
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 flex items-center gap-3">
            <Users className="w-8 h-8 text-cyan-400" />
            Our Authors
          </h1>
          <p className="text-gray-300 text-lg">
            Meet the legal and privacy experts behind Legal Galaxy's content.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {authorList.map((author) => (
            <Link
              key={author.id}
              href={`/authors/${author.id}`}
              className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-cyan-500/30 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-cyan-500/40 flex-shrink-0">
                  {author.image ? (
                    <Image
                      src={author.image}
                      alt={author.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-500/40 to-teal-600/40 text-2xl font-bold text-white"
                    >
                      {authorInitials(author.name)}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                    {author.name}
                  </h2>
                  <p className="text-sm text-gray-400 mt-1">{author.role}</p>
                  <div className="flex items-center gap-1 text-cyan-400 text-sm mt-2 font-medium">
                    View profile
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
