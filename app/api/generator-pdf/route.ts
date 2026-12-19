// app/api/generator-pdf/route.ts
// Returns the generated document as a PDF for the Download PDF button.
// Rendered on the server with the same component as the emailed copy, so the
// browser does not have to download the PDF library.

import { NextResponse } from 'next/server';
import { generatePDF } from '@/app/lib/pdf-generator';
import { buildDocument } from '@/lib/generator/build';
import { fileBase } from '@/lib/generator/render';
import { getTool } from '@/lib/generator/tools';
import type { FormData } from '@/lib/generator/types';

export const runtime = 'nodejs';

// keep answers to sensible sizes
function clean(input: unknown): FormData {
  const out: FormData = {};
  if (!input || typeof input !== 'object') return out;
  for (const [k, v] of Object.entries(input as Record<string, unknown>).slice(0, 80)) {
    if (typeof v === 'string') out[k] = v.slice(0, 2000);
    else if (Array.isArray(v)) out[k] = v.filter((x) => typeof x === 'string').slice(0, 30).map((x) => (x as string).slice(0, 200));
  }
  return out;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const tool = typeof body?.tool === 'string' ? body.tool : '';
    if (!getTool(tool)) {
      return NextResponse.json({ success: false, message: 'Unknown document type' }, { status: 400 });
    }
    const doc = buildDocument(tool, clean(body.formData));
    const pdf = await generatePDF(doc);
    return new NextResponse(new Uint8Array(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileBase(doc)}.pdf"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('generator-pdf error:', error);
    // the short reason helps diagnose hosting problems from the browser console
    const detail = error instanceof Error ? error.message.slice(0, 300) : String(error).slice(0, 300);
    return NextResponse.json({ success: false, message: 'Could not create the PDF', detail }, { status: 500 });
  }
}
