import Link from "next/link";
import { ShieldCheck } from "lucide-react";

/** "Reviewed by" line for guides, insights and law pages (E-E-A-T). */
export function ReviewedBy({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <ShieldCheck className="h-4 w-4 text-cyan-400" aria-hidden="true" />
      <span>
        Reviewed by{" "}
        <Link
          href="/authors/shilpi-kulshrestha"
          className="font-medium text-gray-200 underline-offset-4 hover:text-cyan-300 hover:underline"
        >
          Shilpi Kulshrestha
        </Link>
        , CS, LLB
      </span>
    </span>
  );
}
