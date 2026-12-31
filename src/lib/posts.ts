import { unstable_cache } from "next/cache";
import readingTime from "reading-time";
import { createPublicClient } from "./supabase/public";
import type { Post } from "./types";
import { slugify } from "./types";
import { defaultAuthor } from "./authors";

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ");
}

function formatDate(d: string | null): string {
  if (!d) return new Date().toISOString().slice(0, 10);
  return new Date(d).toISOString().slice(0, 10);
}

// Maps a row from the `posts_with_categories` view into the same `Post`
// shape the rest of the site already expects, so page components don't
// need to change beyond adding `await`.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rowToPost(row: any, includeBody = true): Post {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const categories: string[] = (row.categories_json || []).map((c: any) => c.name);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tags: string[] = (row.tags_json || []).map((t: any) => t.name);
  const sectionLabel = row.section === "how-to" ? "How To" : row.section === "coffee" ? "Let’s Have Coffee" : "Insights";
  const validCategory = [row.primary_category_name, ...categories].find(
    (name: string | null | undefined) => name && !/^uncategori[sz]ed$/i.test(name.trim())
  );
  const primaryCategory = validCategory || sectionLabel;
  const content = includeBody ? (row.body || "") : "";

  return {
    id: row.id,
    title: row.title,
    description: row.excerpt || "",
    category: primaryCategory,
    categories: categories.length ? categories : [primaryCategory],
    tags,
    author: row.author_name || defaultAuthor.name,
    authorSlug: row.author_slug || defaultAuthor.slug,
    image: row.featured_image || "",
    publishedDate: formatDate(row.published_at || row.created_at),
    modifiedDate: formatDate(row.updated_at || row.published_at || row.created_at),
    seoTitle: row.seo_title || undefined,
    seoDescription: row.meta_description || undefined,
    keywords: row.keywords || [],
    featured: !!row.featured,
    editorsPick: !!row.popular,
    trending: !!row.trending,
    draft: row.status !== "published",
    allowComments: row.allow_comments !== false,
    section: row.section === "coffee" ? "coffee" : row.section === "how-to" ? "how-to" : "insights",

    aiSummary: row.ai_summary || undefined,
    keyTakeaways: row.key_takeaways || undefined,
    faq: row.faq || undefined,
    definitions: row.definitions || undefined,
    expertInsight: row.expert_insight || undefined,
    comparisonTable: row.comparison_table || undefined,
    pros: row.pros || undefined,
    cons: row.cons || undefined,
    relatedTopics: row.related_topics || undefined,
    suggestedQuestions: row.suggested_questions || undefined,
    semanticKeywords: row.semantic_keywords || undefined,
    howToSteps: row.how_to_steps || undefined,
    relatedDownloadIds: row.related_download_ids || undefined,

    seriesId: row.series_id || undefined,
    seriesName: row.series_name || undefined,
    seriesSlug: row.series_slug || undefined,
    seriesOrder: row.series_order ?? undefined,
    series: Array.isArray(row.series_json) ? row.series_json.map((item: { id: string; name: string; slug: string; order: number | null }) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
      order: item.order ?? undefined,
    })) : row.series_id ? [{
      id: row.series_id,
      name: row.series_name || "Series",
      slug: row.series_slug || "",
      order: row.series_order ?? undefined,
    }] : [],

    slug: row.slug,
    content,
    readingTime: readingTime(stripHtml(content || row.excerpt || "")).text,
  };
}

const fetchPostsRaw = unstable_cache(async (
  includeDrafts: boolean,
  sections: ("insights" | "coffee" | "how-to")[]
): Promise<Post[]> => {
  const supabase = createPublicClient();
  // Fetch smaller batches so a growing archive cannot time out as one
  // large response. Retry transient errors, never cache a failed fetch as
  // an empty (or partially loaded) archive.
  const pageSize = 50;
  const posts: Post[] = [];
  for (let offset = 0; ; offset += pageSize) {
    let page: Post[] | undefined;
    let lastError = "No data returned";
    for (let attempt = 0; attempt < 3; attempt++) {
      // Archive/list pages need metadata, not the full HTML body.
      // Excluding body reduces Supabase egress for homepage, category, tag,
      // author and section listings. Full article pages still use getPostBySlug().
      const listColumns = [
        "id", "title", "excerpt", "primary_category_name", "categories_json",
        "tags_json", "author_name", "author_slug", "featured_image",
        "published_at", "created_at", "updated_at", "seo_title",
        "meta_description", "keywords", "featured", "popular", "trending",
        "status", "allow_comments", "section", "ai_summary", "key_takeaways",
        "faq", "definitions", "expert_insight", "comparison_table", "pros",
        "cons", "related_topics", "suggested_questions", "semantic_keywords",
        "how_to_steps", "related_download_ids", "series_id", "series_name",
        "series_slug", "series_order", "series_json", "slug"
      ].join(",");
      let query = supabase.from("posts_with_categories").select(listColumns)
        .order("published_at", { ascending: false })
        .order("id", { ascending: true });
      if (!includeDrafts) query = query.eq("status", "published");
      const { data, error } = await query.in("section", sections)
        .range(offset, offset + pageSize - 1);
      if (!error && data) {
        page = data.map((row) => rowToPost(row, false));
        break;
      }
      lastError = error?.message || "No data returned";
      // Quota/billing restrictions are not transient. Retrying them multiplies
      // failed requests without helping the visitor, so fail immediately.
      const errorDetails = error
        ? [error.message, error.code || "", "status" in error ? String(error.status) : ""].join(" ")
        : lastError;
      if (/402|exceed_egress_quota|egress.*quota/i.test(errorDetails)) break;
      if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 500 * (attempt + 1)));
    }
    if (!page) throw new Error(`Unable to load published articles (offset ${offset}): ${lastError}`);
    posts.push(...page);
    if (page.length < pageSize) return posts;
  }
}, ["public-posts-v5"], { revalidate: 21600, tags: ["posts"] });

export async function getAllPosts(
  includeDrafts = false,
  sections: ("insights" | "coffee" | "how-to")[] = ["insights"]
): Promise<Post[]> {
  return fetchPostsRaw(includeDrafts, sections);
}

const fetchPostBySlug = unstable_cache(async (slug: string): Promise<Post | null> => {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("posts_with_categories")
    .select("*")
    .eq("slug", slug)
    .limit(1)
    .maybeSingle();
  if (error) return null;
  if (data) return rowToPost(data);
  // Old indexed links sometimes use capital letters. Resolve the original
  // published slug rather than returning 404; the page route will redirect
  // to its lowercase canonical address where necessary.
  const { data: caseInsensitivePost, error: fallbackError } = await supabase
    .from("posts_with_categories")
    .select("*")
    .ilike("slug", slug)
    .limit(1)
    .maybeSingle();
  if (fallbackError || !caseInsensitivePost) return null;
  return rowToPost(caseInsensitivePost);
}, ["public-post-by-slug-v4"], { revalidate: 21600, tags: ["posts"] });

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return fetchPostBySlug(slug);
}

export async function getPostsBySection(section: "insights" | "coffee" | "how-to"): Promise<Post[]> {
  return getAllPosts(false, [section]);
}

export async function getPostsByCategory(category: string): Promise<Post[]> {
  const posts = await getAllPosts(false, ["insights", "coffee", "how-to"]);
  return posts.filter((p) => getPostCategories(p).some((c) => slugify(c) === slugify(category)));
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
  const posts = await getAllPosts(false, ["insights", "coffee", "how-to"]);
  return posts.filter((p) => p.tags.some((t) => slugify(t) === slugify(tag)));
}

export async function getFeaturedPosts(): Promise<Post[]> {
  const posts = await getAllPosts();
  return posts.filter((p) => p.featured);
}

export function getPostCategories(post: Post): string[] {
  return post.categories?.length ? post.categories : [post.category];
}

export async function getRelatedPosts(post: Post, limit = 3): Promise<Post[]> {
  const supabase = createPublicClient();
  const { data: editorial } = await supabase.from('posts').select('related_post_ids').eq('id', post.id).maybeSingle();
  const curatedIds: string[] = Array.isArray(editorial?.related_post_ids) ? editorial.related_post_ids : [];
  const all = await getAllPosts(false, ["insights", "coffee", "how-to"]);
  const curated = curatedIds.map(id => all.find(p=>p.id===id)).filter((p):p is Post=>!!p && p.slug!==post.slug).slice(0,limit);
  const scored = all
    .filter((p) => p.slug !== post.slug && !curated.some(c=>c.id===p.id))
    .map((p) => {
      const sharedTags = p.tags.filter((t) => post.tags.includes(t)).length;
      const postCats = getPostCategories(post);
      const pCats = getPostCategories(p);
      const sharedCats = pCats.filter((c) => postCats.includes(c)).length;
      return { post: p, score: sharedTags * 2 + sharedCats };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  return [...curated, ...scored.slice(0, Math.max(0,limit-curated.length)).map((s) => s.post)];
}

export async function getAllCategories(
  sections: ("insights" | "coffee" | "how-to")[] = ["insights"]
): Promise<string[]> {
  const posts = await getAllPosts(false, sections);
  const cats = new Set<string>();
  posts.forEach((p) => getPostCategories(p).forEach((c) => { if (!/^uncategori[sz]ed$/i.test(c.trim())) cats.add(c); }));
  return Array.from(cats).sort();
}

export async function getAllTags(): Promise<string[]> {
  const posts = await getAllPosts(false, ["insights", "coffee", "how-to"]);
  const tags = new Set<string>();
  posts.forEach((p) => p.tags.forEach((t) => { if (!["var", "sports-analytics"].includes(slugify(t))) tags.add(t); }));
  return Array.from(tags);
}

export async function getPopularTags(
  limit = 12,
  sections: ("insights" | "coffee" | "how-to")[] = ["insights"]
): Promise<{ tag: string; count: number }[]> {
  const posts = await getAllPosts(false, sections);
  const counts = new Map<string, number>();
  posts.forEach((p) => p.tags.forEach((t) => { if (!["var", "sports-analytics"].includes(slugify(t))) counts.set(t, (counts.get(t) || 0) + 1); }));
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export async function getPopularCategories(limit = 8): Promise<{ category: string; count: number }[]> {
  const posts = await getAllPosts();
  const counts = new Map<string, number>();
  posts.forEach((p) => counts.set(p.category, (counts.get(p.category) || 0) + 1));
  return Array.from(counts.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export async function getTrendingPosts(limit = 5): Promise<Post[]> {
  const posts = await getAllPosts();
  const marked = posts.filter((p) => p.trending);
  if (marked.length > 0) return marked.slice(0, limit);
  return posts.slice(0, limit);
}

export async function getEditorsPicks(limit = 4): Promise<Post[]> {
  const posts = await getAllPosts();
  const marked = posts.filter((p) => p.editorsPick);
  if (marked.length > 0) return marked.slice(0, limit);
  return posts.filter((p) => p.featured).slice(0, limit);
}

export async function getPostsByAuthor(authorSlug: string): Promise<Post[]> {
  const posts = await getAllPosts(false, ["insights", "coffee", "how-to"]);
  return posts.filter((p) => p.authorSlug === authorSlug);
}

/** All published posts in a series, ordered by that series' own part number. */
const fetchSeriesPosts = unstable_cache(
  async (seriesId: string): Promise<Post[]> => {
    const supabase = createPublicClient();
    const { data: assignments, error: assignmentError } = await supabase
      .from("post_series")
      .select("post_id, series_order")
      .eq("series_id", seriesId);
    if (assignmentError || !assignments?.length) return [];

    const { data, error } = await supabase
      .from("posts_with_categories")
      .select("*")
      .in("id", assignments.map((assignment) => assignment.post_id))
      .eq("status", "published");
    if (error || !data) return [];

    const orderByPostId = new Map<string, number | null>(assignments.map((assignment): [string, number | null] => [assignment.post_id, assignment.series_order]));
    return data
      .map((row) => ({
        ...rowToPost(row),
        seriesOrder: orderByPostId.get(row.id) ?? undefined,
      }))
      .sort((a, b) => {
        const aOrder = a.seriesOrder ?? Number.MAX_SAFE_INTEGER;
        const bOrder = b.seriesOrder ?? Number.MAX_SAFE_INTEGER;
        return aOrder - bOrder || a.publishedDate.localeCompare(b.publishedDate);
      });
  },
  ["public-series-posts-v2"],
  { revalidate: 21600, tags: ["posts"] }
);

export async function getSeriesPosts(seriesId: string): Promise<Post[]> {
  return fetchSeriesPosts(seriesId);
}
