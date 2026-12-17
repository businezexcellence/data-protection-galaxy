// app/certificate-course/[moduleId]/quiz/page.tsx
// Server entry: passes only this module's quiz to the client component.
import { notFound } from "next/navigation";
import { fullModulesData } from "@/data/modules";
import QuizClient from "./QuizClient";

export default async function QuizPage({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = await params;
  const mod = fullModulesData.find((m) => m.id === parseInt(moduleId, 10));
  if (!mod) notFound();
  return <QuizClient quizModule={{ id: mod.id, title: mod.title, quiz: mod.quiz }} />;
}
