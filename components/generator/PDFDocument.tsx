// components/generator/PDFDocument.tsx
// The generated document as an A4 PDF (@react-pdf/renderer).
// Used for the download button in the browser and for the emailed copy on the server,
// so both PDFs are identical. Built from the same document model as the preview.

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { Block, GeneratedDoc } from "@/lib/generator/types";
import { DISCLAIMER } from "@/lib/generator/build";

// The built-in PDF fonts have no rupee sign, so it is written out.
const t = (s: string) => s.replace(/₹\s?/g, "Rs. ");

const C = { brand: "#004d40", ink: "#1f2933", muted: "#55636b", line: "#cfe0da", soft: "#f1f7f4" };

const styles = StyleSheet.create({
  page: { paddingTop: 54, paddingBottom: 60, paddingHorizontal: 54, fontFamily: "Helvetica", fontSize: 10, color: C.ink, lineHeight: 1.45 },
  running: { position: "absolute", top: 24, left: 54, right: 54, flexDirection: "row", justifyContent: "space-between", fontSize: 7.5, color: C.muted },
  footRule: { position: "absolute", bottom: 44, left: 54, right: 54, height: 0.5, backgroundColor: C.line },
  foot: { position: "absolute", bottom: 26, width: 240, fontSize: 7.5, color: C.muted },
  band: { backgroundColor: C.brand, paddingVertical: 16, paddingHorizontal: 18, borderRadius: 3, marginBottom: 14 },
  bandSmall: { fontSize: 8, color: "#9fd3c7", letterSpacing: 1 },
  title: { fontSize: 20, fontFamily: "Helvetica-Bold", color: "#ffffff", marginTop: 4 },
  meta: { flexDirection: "row", flexWrap: "wrap", marginBottom: 10 },
  metaItem: { fontSize: 8.5, color: C.muted, marginRight: 14, marginBottom: 2 },
  metaKey: { fontFamily: "Helvetica-Bold", color: C.ink },
  h2: { fontSize: 12, fontFamily: "Helvetica-Bold", color: C.brand, marginTop: 12, marginBottom: 6, paddingBottom: 3, borderBottomWidth: 0.75, borderBottomColor: C.line },
  p: { marginBottom: 6 },
  li: { flexDirection: "row", marginBottom: 3, paddingRight: 6 },
  bullet: { width: 14, color: C.brand },
  liText: { flex: 1 },
  box: { width: 8, height: 8, borderWidth: 0.8, borderColor: C.brand, marginTop: 2, marginRight: 7 },
  note: { backgroundColor: C.soft, borderLeftWidth: 2.5, borderLeftColor: "#00796b", padding: 7, marginBottom: 7, fontSize: 9 },
  table: { borderWidth: 0.6, borderColor: "#b7c9c2", marginBottom: 8 },
  tr: { flexDirection: "row", borderTopWidth: 0.6, borderTopColor: "#b7c9c2" },
  th: { flex: 1, padding: 5, fontSize: 8.5, fontFamily: "Helvetica-Bold", backgroundColor: "#e6f0ec", color: "#00332a" },
  td: { flex: 1, padding: 5, fontSize: 8.5 },
  k: { width: "34%", padding: 5, fontSize: 8.5, fontFamily: "Helvetica-Bold", backgroundColor: "#f4f8f6" },
  v: { flex: 1, padding: 5, fontSize: 8.5, minHeight: 16 },
  disclaimer: { marginTop: 18, paddingTop: 8, borderTopWidth: 0.5, borderTopColor: C.line, fontSize: 7.5, color: C.muted, fontFamily: "Helvetica-Oblique" },
});

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <Text style={styles.p}>{t(b.text)}</Text>;
    case "note":
      return <Text style={styles.note}>{t(b.text)}</Text>;
    case "ul":
    case "ol":
      return (
        <View style={{ marginBottom: 5 }}>
          {b.items.map((i, n) => (
            <View key={n} style={styles.li} wrap={false}>
              <Text style={styles.bullet}>{b.t === "ul" ? "•" : `${n + 1}.`}</Text>
              <Text style={styles.liText}>{t(i)}</Text>
            </View>
          ))}
        </View>
      );
    case "check":
      return (
        <View style={{ marginBottom: 5 }}>
          {b.items.map((i, n) => (
            <View key={n} style={styles.li} wrap={false}>
              <View style={styles.box} />
              <Text style={styles.liText}>{t(i)}</Text>
            </View>
          ))}
        </View>
      );
    case "fields":
      return (
        <View style={styles.table}>
          {b.rows.map(([k, v], n) => (
            <View key={n} style={n ? styles.tr : { flexDirection: "row" }} wrap={false}>
              <Text style={styles.k}>{t(k)}</Text>
              <Text style={styles.v}>{t(v)}</Text>
            </View>
          ))}
        </View>
      );
    case "table":
      return (
        <View style={styles.table}>
          <View style={{ flexDirection: "row" }} fixed={false}>
            {b.head.map((h, n) => (
              <Text key={n} style={styles.th}>{t(h)}</Text>
            ))}
          </View>
          {b.rows.map((r, n) => (
            <View key={n} style={styles.tr} wrap={false}>
              {r.map((c, m) => (
                <Text key={m} style={styles.td}>{t(c)}</Text>
              ))}
            </View>
          ))}
        </View>
      );
  }
}

interface PDFDocumentProps {
  doc: GeneratedDoc;
  docId?: string;
}

export function PDFDocument({ doc, docId }: PDFDocumentProps) {
  const id = docId ?? `LG-${Date.now().toString(36).toUpperCase()}`;
  return (
    <Document title={`${doc.title} — ${doc.org}`} author={doc.org} creator="Legal Galaxy Document Generator" producer="Legal Galaxy">
      <Page size="A4" style={styles.page}>
        <View style={styles.running} fixed>
          <Text>{t(doc.org)}</Text>
          <Text render={({ pageNumber, totalPages }) => `${t(doc.title)}  ·  Page ${pageNumber} of ${totalPages}`} />
        </View>
        <View style={styles.footRule} fixed />
        <Text style={[styles.foot, { left: 54 }]} fixed>
          Document ID: {id}
        </Text>
        <Text style={[styles.foot, { right: 54, textAlign: "right" }]} fixed>
          Legal Galaxy Document Generator
        </Text>

        <View style={styles.band}>
          <Text style={styles.bandSmall}>{t(doc.org.toUpperCase())}</Text>
          <Text style={styles.title}>{t(doc.title)}</Text>
        </View>
        <View style={styles.meta}>
          {doc.meta.map(([k, v]) => (
            <Text key={k} style={styles.metaItem}>
              <Text style={styles.metaKey}>{k}: </Text>
              {t(v)}
            </Text>
          ))}
        </View>

        {doc.sections.map((s, i) => (
          <View key={i}>
            <Text style={styles.h2} minPresenceAhead={60}>{t(s.h)}</Text>
            {s.blocks.map((b, j) => (
              <BlockView key={j} b={b} />
            ))}
          </View>
        ))}

        <Text style={styles.disclaimer}>{DISCLAIMER}</Text>

      </Page>
    </Document>
  );
}
