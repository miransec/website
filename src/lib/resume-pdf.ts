/**
 * Minimal, dependency-free PDF writer for the public resume.
 * The resume text lives in src/data/resume.ts so it stays editable and
 * reviewable in git; /resume.pdf renders it on demand. ASCII only
 * (Helvetica / WinAnsi) — keep resume lines plain ASCII.
 */

export type ResumeLine = {
  text: string;
  size?: number;
  bold?: boolean;
  /** Extra points of space before this line. */
  gapBefore?: number;
  /** Gray text (secondary lines). */
  muted?: boolean;
};

const PAGE_WIDTH = 612; // US Letter
const PAGE_HEIGHT = 792;
const MARGIN_X = 54;
const TOP_Y = 742;
const BOTTOM_Y = 56;

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7e]/g, "-")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function pageContent(lines: ResumeLine[]): string {
  const ops: string[] = [];
  let y = TOP_Y;
  for (const line of lines) {
    const size = line.size ?? 10;
    y -= line.gapBefore ?? 0;
    const font = line.bold ? "F2" : "F1";
    const gray = line.muted ? "0.38" : "0.08";
    ops.push(
      `BT /${font} ${size} Tf ${gray} g 1 0 0 1 ${MARGIN_X} ${y.toFixed(1)} Tm (${escapePdfText(line.text)}) Tj ET`,
    );
    y -= size * 1.45;
  }
  return ops.join("\n");
}

function paginate(lines: ResumeLine[]): ResumeLine[][] {
  const pages: ResumeLine[][] = [[]];
  let y = TOP_Y;
  for (const line of lines) {
    const size = line.size ?? 10;
    const needed = (line.gapBefore ?? 0) + size * 1.45;
    if (y - needed < BOTTOM_Y && pages[pages.length - 1].length > 0) {
      pages.push([]);
      y = TOP_Y;
    }
    pages[pages.length - 1].push(line);
    y -= needed;
  }
  return pages;
}

export function buildResumePdf(lines: ResumeLine[]): Uint8Array {
  const pages = paginate(lines);

  // Object layout: 1 catalog, 2 pages, 3 font regular, 4 font bold,
  // then per page: page object + content stream.
  const objects: string[] = [];
  const pageObjectIds = pages.map((_, i) => 5 + i * 2);
  const contentObjectIds = pages.map((_, i) => 6 + i * 2);

  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] =
    `<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] ` +
    `/Count ${pages.length} >>`;
  objects[3] =
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objects[4] =
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";

  pages.forEach((pageLines, i) => {
    objects[pageObjectIds[i]] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] ` +
      `/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> ` +
      `/Contents ${contentObjectIds[i]} 0 R >>`;
    const stream = pageContent(pageLines);
    objects[contentObjectIds[i]] =
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
  });

  const maxId = 4 + pages.length * 2;
  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (let id = 1; id <= maxId; id++) {
    offsets[id] = pdf.length;
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${maxId + 1}\n0000000000 65535 f \n`;
  for (let id = 1; id <= maxId; id++) {
    pdf += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  pdf +=
    `trailer\n<< /Size ${maxId + 1} /Root 1 0 R >>\n` +
    `startxref\n${xrefStart}\n%%EOF\n`;

  return new TextEncoder().encode(pdf);
}
