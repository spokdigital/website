import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import { BlogClient } from "./components/blog-client";

export const dynamic = "force-dynamic";
export const revalidate = 60;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.spok.digital";
const PATH = "/blogs"; // change to "/blogs" if that's your route
const URL = `${SITE_URL}${PATH}`;

const TITLE = "Blog — Ideas That Inspire";
const DESCRIPTION = "Read our latest articles, guides, and insights.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
  },
};

async function getData() {
  const [posts, categories] = await Promise.all([
    prisma.blogPost.findMany({
      where: { status: "published" },
      orderBy: { publishedAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        author: true,
        category: true,
        tags: true,
        coverImage: true,
        publishedAt: true,
        createdAt: true,
        body: true,
      },
    }),
    prisma.blogPost.groupBy({
      by: ["category"],
      where: { status: "published", category: { not: null } },
      _count: { category: true },
      orderBy: { _count: { category: "desc" } },
    }),
  ]);

  // Collect all tags with counts
  const tagMap: Record<string, number> = {};
  posts.forEach((p) => {
    const tagsStr = p.tags ?? "";
    tagsStr
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .forEach((tag) => {
        tagMap[tag] = (tagMap[tag] ?? 0) + 1;
      });
  });
  const tags = Object.entries(tagMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([tag]) => tag);

  return { posts, categories, tags };
}

export default async function BlogPage() {
  const { posts, categories, tags } = await getData();
  const latest = posts.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <BlogClient posts={posts} />
    </div>
  );
}
