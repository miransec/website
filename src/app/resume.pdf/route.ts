import { resumeLines } from "@/data/resume";
import { buildResumePdf } from "@/lib/resume-pdf";

export const dynamic = "force-static";

export function GET() {
  const pdf = buildResumePdf(resumeLines);
  return new Response(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'inline; filename="Muhammad-Miran-Resume.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
