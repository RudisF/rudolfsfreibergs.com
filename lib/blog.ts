import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO string
  tags: string[];
  author: string;
  cover: string | null;
  hero: string | null;
  /** CSS object-position for the banner, e.g. "50% 0%". Default keeps the old framing. */
  heroPosition: string | null;
  related: { label: string; href: string }[];
  readingTime: string; // e.g. "5 min read"
  /** Optional position on /blog: 1 is the lead post. Posts without it follow, newest first. */
  order: number | null;
  /** Last content update, ISO. Falls back to date. */
  updated: string;
  /** 2-3 sentence direct answer shown at the top of the post. */
  summary: string | null;
  /** Question/answer pairs parsed from the post's FAQ section. */
  faqs: { q: string; a: string }[];
  /** Background theme for the post page. */
  theme: "paper" | "desert" | "night";
}

function plain(md: string) {
  return md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}

function parseFaqs(content: string) {
  const start = content.search(/^## .*FAQ/m);
  if (start < 0) return [];
  const rest = content.slice(start);
  const next = rest.slice(3).search(/^## /m);
  const section = next < 0 ? rest : rest.slice(0, next + 3);
  const out: { q: string; a: string }[] = [];
  const re = /^\*\*(.+?)\*\*\\?\s*\n(.+)$/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(section))) out.push({ q: plain(m[1]), a: plain(m[2]) });
  return out;
}

function parseFile(file: string): PostMeta {
  const slug = file.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);

  const rt = data.readingTime ?? readingTime(content).text;
  const dateValue = data.date ? new Date(data.date) : new Date();

  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: dateValue.toISOString(),
    tags: Array.isArray(data.tags) ? data.tags : [],
    author: data.author ?? "Rudolfs Freibergs",
    cover: data.cover ?? null,
    hero: data.hero ?? null,
    heroPosition: typeof data.heroPosition === "string" ? data.heroPosition : null,
    related: Array.isArray(data.related)
      ? data.related.filter((r: any) => r && r.label && r.href)
      : [],
    readingTime: typeof rt === "string" ? rt : String(rt),
    order: typeof data.order === "number" ? data.order : null,
    updated: data.updated ? new Date(data.updated).toISOString() : dateValue.toISOString(),
    summary: typeof data.summary === "string" ? data.summary : null,
    faqs: parseFaqs(content),
    theme: data.theme === "night" || data.theme === "desert" ? data.theme : "paper",
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(parseFile)
    .sort((a, b) => {
      if (a.order !== null || b.order !== null) {
        return (a.order ?? Infinity) - (b.order ?? Infinity);
      }
      return +new Date(b.date) - +new Date(a.date);
    });
}

export function getPostBySlug(slug: string): PostMeta | null {
  const candidates = [`${slug}.mdx`, `${slug}.md`];
  const file = candidates.find((f) => fs.existsSync(path.join(BLOG_DIR, f)));
  return file ? parseFile(file) : null;
}
