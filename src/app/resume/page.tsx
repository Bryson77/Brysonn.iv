import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ResumeView } from "@/components/ResumeView";
import { buildPageMetadata, buildResumeGraph } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Resume",
  description:
    "Curriculum Vitae and Resume of Bryson Mabilo, computer science student, founder of Cohryn and Estavo, creator of Saktus, and AWS SBG TUT Marketing and Event Lead.",
  path: "/resume",
});

export default function ResumePage() {
  const pdfDiskPath = path.join(
    process.cwd(),
    "public",
    "resume",
    "Bryson-Mabilo-Resume.pdf"
  );
  const hasPdf = fs.existsSync(pdfDiskPath);

  return (
    <>
      <JsonLd data={buildResumeGraph()} />
      <ResumeView hasPdf={hasPdf} />
    </>
  );
}
