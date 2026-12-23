import type { StaticImageData } from "next/image";
import ai from "@/assets/resume/ai-engineering.webp";
import it from "@/assets/resume/it-support-and-systems.webp";
import software from "@/assets/resume/software-engineering.webp";

export type Resume = { slug: string; label: string; page: StaticImageData; pdf: string };

/** The first one opens by default. The PDFs and page images carry no phone number; keep it that way. */
export const resumes: readonly [Resume, ...Resume[]] = [
  {
    slug: "software",
    label: "Software",
    page: software,
    pdf: "/resume/yong-hwan-cho-software-engineering.pdf",
  },
  { slug: "ai", label: "AI", page: ai, pdf: "/resume/yong-hwan-cho-ai-engineering.pdf" },
  {
    slug: "it",
    label: "IT and systems",
    page: it,
    pdf: "/resume/yong-hwan-cho-it-support-and-systems.pdf",
  },
];
