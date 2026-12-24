// app/sitemap.ts
import type { MetadataRoute } from 'next'
import { insightsData } from '@/data/insights'
import { guidesData } from '@/data/guides'
import { caseStudiesData } from '@/data/case-studies'
import { countries } from '@/data/countries'
import { fullModulesData } from '@/data/modules'
import { ACT_SECTIONS, RULES, LAW_REVIEWED_ISO, sectionHref, ruleHref } from '@/data/dpdp-law'

import { SITE_URL } from "@/lib/constants";

// Jab site ka bada content change karo, tab ye date update karna
const SITE_UPDATED = new Date('2026-11-27')

// "23 Feb 2026" ya "2026-02-23" dono parse ho jaate hain
function toDate(value?: string): Date {
  if (!value) return SITE_UPDATED
  const d = new Date(value)
  return isNaN(d.getTime()) ? SITE_UPDATED : d
}

const staticPaths = [
  '',
  '/scorecard',
  '/galaxy',
  '/insight',
  '/map',
  '/generator',
  '/certificate-course',
  '/about',
  '/contact',
  '/resources',
  '/resources/guides',
  '/resources/case-studies',
  '/resources/faqs',
  '/resources/forms',
  '/resources/training',
  '/resources/links',
  '/resources/guidelines',
  '/board',
  '/rights',
  '/obligations',
  '/penalties',
  '/provisions',
  '/dpdp-rules',
  '/lawful-processing',
  '/cross-border',
  '/compare',
  '/compare/dpdpa-vs-ccpa',
  '/compare/dpdpa-vs-gdpr', // page exist na kare to ye line hata do
  '/compare/dpdpa-vs-pipl', // page exist na kare to ye line hata do
  '/authors',
  '/authors/shilpi-kulshrestha',
  '/authors/rojalin-panda',
  '/authors/vaibhav-pasrija',
  '/glossary',
  '/data-principal-rights',
  '/consent-notice',
  '/grievance-redressal',
  '/privacy-policy',
  '/terms',
  '/disclaimer',
]

// Pages whose content changed after SITE_UPDATED (real dates, not the build date)
const PAGE_UPDATED: Record<string, string> = {
  '': '2026-12-22',
  '/resources': '2026-12-22',
  '/resources/faqs': '2026-12-22',
  '/resources/forms': '2026-12-22',
  '/resources/training': '2026-12-22',
  '/resources/links': '2026-12-22',
  '/resources/guidelines': '2026-12-22',
  '/compare': '2026-12-22',
  '/compare/dpdpa-vs-ccpa': '2026-12-22',
  '/compare/dpdpa-vs-gdpr': '2026-12-24',
  '/compare/dpdpa-vs-pipl': '2026-12-22',
  '/authors': '2026-12-22',
  '/about': '2026-12-19',
  '/contact': '2026-12-19',
  '/insight': '2026-12-19',
  '/generator': '2026-12-19',
  '/privacy-policy': '2026-12-18',
  '/dpdp-rules': '2026-12-24',
  '/resources/guides': '2026-12-19',
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = staticPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: PAGE_UPDATED[path] ? new Date(PAGE_UPDATED[path]) : SITE_UPDATED,
  }))

  const insightPages = insightsData.map((i) => ({
    url: `${SITE_URL}/insight/${i.slug}`,
    lastModified: toDate(i.updated ?? i.date),
  }))

  const guidePages = guidesData.map((g) => ({
    url: `${SITE_URL}/resources/guides/${g.slug}`,
    lastModified: toDate(g.lastUpdated),
  }))

  const caseStudyPages = caseStudiesData.map((cs) => ({
    url: `${SITE_URL}/resources/case-studies/${cs.slug}`,
    lastModified: toDate(cs.date),
  }))

  const countryPages = countries.map((c) => ({
    url: `${SITE_URL}/country/${c.id}`,
    lastModified: SITE_UPDATED,
  }))

  const modulePages = fullModulesData.map((m) => ({
    url: `${SITE_URL}/certificate-course/${m.id}`,
    lastModified: SITE_UPDATED,
  }))

  // Every lesson now has its own title, description and canonical
  const lessonPages = fullModulesData.flatMap((m) =>
    m.chapters.flatMap((ch) =>
      ch.lessons.map((l) => ({
        url: `${SITE_URL}/certificate-course/${m.id}/lesson/${l.id}`,
        lastModified: SITE_UPDATED,
      })),
    ),
  )

  // Section-by-section DPDP Act and rule-by-rule DPDP Rules
  const lawUpdated = new Date(LAW_REVIEWED_ISO)
  const lawPages = [
    ...ACT_SECTIONS.map((x) => ({ url: `${SITE_URL}${sectionHref(x.n)}`, lastModified: lawUpdated })),
    ...RULES.map((x) => ({ url: `${SITE_URL}${ruleHref(x.n)}`, lastModified: lawUpdated })),
  ]

  return [
    ...staticPages,
    ...lawPages,
    ...insightPages,
    ...guidePages,
    ...caseStudyPages,
    ...countryPages,
    ...modulePages,
    ...lessonPages,
  ]
}