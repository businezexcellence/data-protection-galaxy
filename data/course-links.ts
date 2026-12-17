// data/course-links.ts
// Related certificate-course lessons shown at the end of insights and guides.
// Only links are added; article text is unchanged. Pairs are [moduleId, lessonId].
import { fullModulesData } from "@/data/modules";

export interface CourseLessonLink {
  href: string;
  title: string;
  moduleLabel: string;
}

const MAP: Record<string, [number, number][]> = {
  // ----- insights -----
  "global-data-protection-laws": [[18, 1], [18, 3], [18, 4], [18, 7], [18, 8], [18, 9], [18, 10], [18, 11]],
  "gdpr-compliance-guide": [[18, 1], [2, 7], [2, 9], [6, 10], [18, 13]],
  "cross-border-data-transfer": [[11, 1], [11, 2], [11, 4], [11, 5], [11, 10], [11, 11], [18, 11]],
  "data-subject-rights-guide": [[6, 1], [6, 2], [6, 3], [6, 4], [6, 7], [6, 8], [6, 10]],
  "grievance-officer-dpo-india": [[6, 3], [6, 8], [16, 7], [16, 8], [8, 9]],
  "dpo-services-india": [[8, 9], [16, 7], [8, 4]],
  "significant-data-fiduciary-readiness": [[8, 1], [8, 4], [8, 6], [8, 9], [8, 10], [8, 11]],
  "dpdp-act-director-liability": [[10, 5], [10, 3], [8, 8], [9, 9]],
  "data-protection-board-portal-launch-2026": [[9, 1], [9, 4], [9, 10], [9, 9]],
  "dpdp-removal-of-difficulties-order-2026": [[8, 4], [8, 15]],
  "data-breach-response-dpdp": [[15, 1], [15, 4], [15, 7], [15, 8], [15, 9], [15, 10], [10, 14], [16, 6]],
  "data-processing-agreement-dpdp": [[16, 3], [4, 10], [7, 10], [11, 11], [16, 12]],
  "saas-data-fiduciary-or-processor": [[4, 9], [4, 10], [16, 3]],
  "ropa-under-dpdp-act": [[16, 10], [13, 4], [13, 1], [11, 10]],
  "dpdp-compliance-guide": [[16, 10], [16, 1], [16, 5], [13, 1], [12, 7], [14, 10]],
  "it-act-spdi-rules-to-dpdp-act": [[12, 1], [12, 2], [12, 3], [12, 4], [2, 17]],
  "ai-and-data-protection": [[17, 1], [17, 4], [17, 6], [17, 8], [17, 9], [17, 10]],
  "dpdp-compliance-startups-smes": [[16, 1], [16, 3], [16, 10], [13, 1], [14, 10]],
  "sector-specific-data-protection": [[19, 1], [19, 2], [19, 5], [19, 6], [19, 7], [19, 13], [19, 14]],
  "consent-management-platform-dpdp": [[5, 1], [5, 2], [5, 3], [5, 5], [5, 6], [16, 11], [12, 8]],
  "consent-managers-india": [[4, 12], [4, 7], [5, 3]],
  "cookie-consent-dpdp-act": [[5, 1], [5, 8], [5, 9], [7, 14]],
  "marketing-consent-dpdp-act": [[5, 1], [5, 2], [5, 7], [7, 14]],
  "click-wrap-agreements-consent": [[4, 7], [5, 1], [5, 8]],
  "edtech-childrens-data-dpdp": [[4, 11], [7, 12], [7, 13], [7, 14], [6, 11]],
  "employee-data-dpdp-act": [[16, 4], [7, 6], [7, 9]],
  // ----- guides -----
  "dpdpa-2023-complete-guide": [[4, 1], [4, 7], [4, 8], [4, 9], [6, 6], [10, 1], [9, 1]],
  "gdpr-essentials-indian-companies": [[18, 1], [2, 7], [18, 11], [18, 5]],
  "gdpr-vs-dpdpa": [[18, 13], [18, 1], [2, 7], [6, 10]],
  "ccpa-cpra-overview": [[18, 2], [18, 13]],
  "cross-border-data-transfer-guide": [[11, 1], [11, 5], [11, 10], [11, 11], [18, 4], [18, 11]],
  "dpo-handbook": [[8, 9], [16, 7], [16, 8], [6, 3], [8, 8]],
  "dpia-guide": [[8, 6], [16, 9], [17, 9], [8, 8]],
};

/** Guides share some slugs with insights; prefix lets a guide use its own list. */
export function getCourseLessons(slug: string, kind: "insight" | "guide" = "insight"): CourseLessonLink[] {
  const key = kind === "guide" && MAP[`${slug}-guide`] ? `${slug}-guide` : slug;
  const pairs = MAP[key] ?? [];
  const out: CourseLessonLink[] = [];
  for (const [moduleId, lessonId] of pairs) {
    const mod = fullModulesData.find((m) => m.id === moduleId);
    if (!mod) continue;
    for (const chapter of mod.chapters) {
      const lesson = chapter.lessons.find((l) => l.id === lessonId);
      if (lesson) {
        out.push({
          href: `/certificate-course/${moduleId}/lesson/${lessonId}`,
          title: lesson.title,
          moduleLabel: `Module ${moduleId}: ${mod.title}`,
        });
        break;
      }
    }
  }
  return out;
}

export interface LessonGuideLink {
  href: string;
  title: string;
  kind: string;
}

/**
 * Reverse of MAP: insights and guides that cover the topic of a lesson.
 * Shown on lesson pages as "Read the full guide" so lessons pass visitors and
 * link authority to the main article for each topic.
 */
export function getGuidesForLesson(
  moduleId: number,
  lessonId: number,
  insightTitles: Record<string, string>,
  guideTitles: Record<string, string>,
  limit = 3,
): LessonGuideLink[] {
  const out: LessonGuideLink[] = [];
  for (const [key, pairs] of Object.entries(MAP)) {
    if (!pairs.some(([m, l]) => m === moduleId && l === lessonId)) continue;
    // "<slug>-guide" keys are guides whose slug is shared with an insight (see getCourseLessons).
    const base = key.endsWith("-guide") ? key.slice(0, -6) : "";
    if (base && guideTitles[base] && insightTitles[base]) {
      out.push({ href: `/resources/guides/${base}`, title: guideTitles[base], kind: "Guide" });
    } else if (insightTitles[key]) {
      out.push({ href: `/insight/${key}`, title: insightTitles[key], kind: "Insight" });
    } else if (guideTitles[key]) {
      out.push({ href: `/resources/guides/${key}`, title: guideTitles[key], kind: "Guide" });
    } else {
      continue;
    }
    if (out.length >= limit) break;
  }
  return out;
}
