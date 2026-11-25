import {
  CREDENTIALS,
  CREATIVE_PROJECTS,
  CREATIVE_WEB_WORKS,
  DEV_PRODUCTS,
  DEV_SKILLS,
  OWNER,
} from "@/data/portfolio";
import { canonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${OWNER.fullName}`,
    "",
    `> Official portfolio of ${OWNER.fullName}, a founder and full-stack software developer based in ${OWNER.location}, focused on agentic-driven development, multi-tenant SaaS, e-commerce infrastructure, relational databases, and cloud deployments on Cloudflare and AWS. Also operates a separate creative practice under @${OWNER.handle}.`,
    "",
    "## Core Pages",
    `- [Home](${canonicalUrl("/")}): Overview of Bryson Mabilo, agentic-driven engineering workflow, and flagship software platforms.`,
    `- [Developer Portfolio](${canonicalUrl("/developer")}): Engineering capabilities, technical stack, verified credentials, and selected projects.`,
    `- [About](${canonicalUrl("/about")}): Background, AWS Student Builder Group leadership, certifications, and practice overview.`,
    `- [Creative Studio](${canonicalUrl("/creative")}): Web design showcase, graphic posters, Amapiano DJing, fashion modelling, and event photography (@${OWNER.handle}).`,
    `- [Resume](${canonicalUrl("/resume")}): Curriculum Vitae and downloadable PDF resume.`,
    `- [Contact](${canonicalUrl("/contact")}): Categorised enquiry form delivering to ${OWNER.contactEmail}.`,
    "",
    "## Software Products & Platforms",
    ...DEV_PRODUCTS.flatMap((product) => [
      `### ${product.name}`,
      `- Portfolio URL: ${canonicalUrl(`/developer/${product.slug}`)}`,
      ...(product.liveUrl ? [`- Live URL: ${product.liveUrl}`] : []),
      `- Category: ${product.category}`,
      `- Role: ${product.role}`,
      `- Timeline: ${product.year}`,
      `- Summary: ${product.overview}`,
      ...(product.problem ? [`- Problem Addressed: ${product.problem}`] : []),
      `- Technologies: ${product.stack.join(", ")}`,
      ...(product.outcome ? [`- Status: ${product.outcome}`] : []),
      "",
    ]),
    "## Web Design Showcase (Creative Studio)",
    ...CREATIVE_WEB_WORKS.map(
      (site) =>
        `- [${site.name}](${site.liveUrl}) (${site.discipline}, ${site.year}): ${site.summary}`
    ),
    "",
    "## Creative Case Studies",
    ...CREATIVE_PROJECTS.map(
      (project) =>
        `- [${project.title}](${canonicalUrl(`/creative/${project.slug}`)}) (${project.category}, ${project.year}): ${project.overview}`
    ),
    "",
    "## Technical Focus & Capabilities",
    ...DEV_SKILLS.map(
      (skill) => `- **${skill.area}**: ${skill.summary}`
    ),
    "",
    "## Credentials & Community Leadership",
    ...CREDENTIALS.map(
      (cred) =>
        `- **${cred.title}** (${cred.issuer}, ${cred.issued}): ${cred.summary}${cred.verifyUrl ? ` [Verify](${cred.verifyUrl})` : ""}`
    ),
    "",
    "## Public Profiles & Contact",
    `- Website: ${canonicalUrl("/")}`,
    `- Email: ${OWNER.contactEmail}`,
    `- GitHub: ${OWNER.socials.github.href}`,
    `- Instagram: ${OWNER.socials.instagram.href}`,
    `- TikTok: ${OWNER.socials.tiktok.href}`,
  ];

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
