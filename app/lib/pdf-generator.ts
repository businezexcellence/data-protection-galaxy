import { renderToBuffer } from '@react-pdf/renderer';
import { PDFDocument } from '@/components/generator/PDFDocument';
import type { GeneratedDoc } from '@/lib/generator/types';

// Renders a generated document to a PDF buffer on the server (emailed copy).
export async function generatePDF(doc: GeneratedDoc) {
  try {
    return await renderToBuffer(PDFDocument({ doc }));
  } catch (error) {
    console.error('PDF generation error:', error);
    throw error;
  }
}
