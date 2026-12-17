// app/certificate-course/[...slug]/page.tsx
// Server entry for module and lesson pages. It looks up the module here and hands only that
// module to the client component, so the browser no longer downloads all 20 modules (~1 MB)
// on every lesson page. It also adds "Read the full guide" links to the matching insights/guides.
import { notFound } from "next/navigation";
import { fullModulesData } from "@/data/modules";
import { insightsData } from "@/data/insights";
import { guidesData } from "@/data/guides";
import { getGuidesForLesson } from "@/data/course-links";
import CoursePageClient from "./CoursePageClient";

type Params = Promise<{ slug?: string[] }>;

const insightTitles: Record<string, string> = Object.fromEntries(insightsData.map((i) => [i.slug, i.title]));
const guideTitles: Record<string, string> = Object.fromEntries(guidesData.map((g) => [g.slug, g.title]));

export default async function CoursePage({ params }: { params: Params }) {
  const { slug = [] } = await params;
  const [moduleId, , lessonId] = slug;
  const currentModule = fullModulesData.find((m) => m.id === parseInt(moduleId ?? "", 10));
  if (!currentModule) notFound();

  const nextModule = fullModulesData.find((m) => m.id === currentModule.id + 1);
  const relatedGuides = lessonId
    ? getGuidesForLesson(currentModule.id, parseInt(lessonId, 10), insightTitles, guideTitles)
    : [];

  return (
    <CoursePageClient
      slug={slug}
      currentModule={currentModule}
      nextModuleTitle={nextModule?.title ?? null}
      totalModules={fullModulesData.length}
      relatedGuides={relatedGuides}
    />
  );
}
