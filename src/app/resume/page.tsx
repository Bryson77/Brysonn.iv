import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { ResumeView } from "@/components/ResumeView";

export const metadata: Metadata = {
  title: "Resume",
  description: "Curriculum Vitae and Resume of Bryson Mabilo.",
};

export default function ResumePage() {
  const pdfDiskPath = path.join(
    process.cwd(),
    "public",
    "resume",
    "Bryson-Mabilo-Resume.pdf"
  );
  const hasPdf = fs.existsSync(pdfDiskPath);

  return <ResumeView hasPdf={hasPdf} />;
}
