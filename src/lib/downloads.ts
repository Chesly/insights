import { unstable_cache } from "next/cache";
import { createPublicClient } from "./supabase/public";
import { slugify, type FaqItem } from "./types";

export interface DownloadItem {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  thumbnailUrl: string;
  hasDeliverable: boolean;
  fileType: "pdf" | "zip" | "doc" | "other";
  category?: string;
  tier: "free" | "premium" | "paid";
  /** ZAR selling price, only meaningful when tier is the paid/"Premium" tier. */
  price?: number;
  /** ZAR original price. When set and higher than `price`, the item is
      automatically treated as "On Sale" — no separate tier needed for
      that, it's just a price comparison. */
  compareAtPrice?: number;
  downloadCount: number;
  targetAudience: string[];
  solves: string[];
  seoTitle?: string;
  metaDescription?: string;
  /** Optional checkout/payment link. When set on a "paid" download, the
      site shows a real "Buy Now" button instead of "Coming Soon". */
  storeUrl?: string;
  /** Extra photos shown in the single-product gallery, beyond thumbnailUrl
      (which stays the featured image used everywhere else — cards, teasers). */
  galleryImages: string[];
  /** What's actually included/capable — distinct from `solves` (the
      problem) and `targetAudience` (who it's for). Shown only on the
      single product page. */
  keyFeatures: string[];
  howItHelps: string[];
  whyYouNeedIt: string[];
  /** SEO/long-tail terms — shown only on the single product page, never
      on the shop grid. */
  tags: string[];
  /** When non-empty, this product IS a bundle — the single fileUrl above
      is ignored for download purposes and the customer instead lands on
      a page listing each of these, individually. Most sold products
      (spreadsheet + how-to PDF + audio + Word doc) are bundles. */
  bundleFiles: BundleFile[];
  /** Shown as an on-page FAQ accordion and emitted as FAQPage JSON-LD —
      same shape/purpose as the (currently admin-inaccessible) `faq` field
      already used on posts. */
  faq: FaqItem[];
  /** Manually curated related products/posts — shown ahead of (not
      instead of) the automatic same-category matches, so an editor can
      build a deliberate internal-linking cluster (e.g. this toolkit and
      the two articles that sell it) rather than relying on category
      matching alone. */
  relatedDownloadIds: string[];
  relatedPostIds: string[];
}

export interface BundleFile {
  name: string;
  url: string;
  fileType: "pdf" | "zip" | "doc" | "xlsx" | "audio" | "other";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rowToDownload(row: any): DownloadItem {
  return {
    id: row.id,
    // Falls back to a name-derived slug if the row predates the slug
    // column/backfill, so nothing 404s while data is still catching up.
    slug: row.slug || slugify(row.name),
    name: row.name,
    subtitle: row.subtitle || "",
    description: row.description || "",
    thumbnailUrl: row.thumbnail_url || "",
    // Keep private deliverable URLs out of public page props and RSC payloads.
    hasDeliverable: Boolean(row.file_url || (row.bundle_files || []).length),
    fileType: row.file_type || "other",
    category: row.category?.name,
    tier: row.tier === "premium" || row.tier === "paid" ? row.tier : "free",
    price: row.price != null ? Number(row.price) : undefined,
    compareAtPrice: row.compare_at_price != null ? Number(row.compare_at_price) : undefined,
    downloadCount: row.download_count || 0,
    targetAudience: row.target_audience || [],
    solves: row.solves || [],
    seoTitle: row.seo_title || undefined,
    metaDescription: row.meta_description || undefined,
    storeUrl: row.store_url || undefined,
    galleryImages: row.gallery_images || [],
    keyFeatures: row.key_features || [],
    howItHelps: row.how_it_helps || [],
    whyYouNeedIt: row.why_you_need_it || [],
    tags: row.tags || [],
    bundleFiles: (row.bundle_files || []).map((file: BundleFile) => ({
      name: file.name,
      fileType: file.fileType,
      url: "",
    })),
    faq: row.faq || [],
    relatedDownloadIds: row.related_download_ids || [],
    relatedPostIds: row.related_post_ids || [],
  };
}

export const getAllDownloads = unstable_cache(async (): Promise<DownloadItem[]> => {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("downloads")
    .select("*, category:categories(name)")
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  if (error) {
    // Do not turn a database failure into an empty catalogue. Throwing keeps
    // Next.js from caching a false zero-result response; the page can recover
    // automatically when Supabase is available again.
    console.error("[downloads] Failed to load published downloads:", error.message);
    throw new Error(`Failed to load published downloads: ${error.message}`);
  }
  if (!data) {
    console.error("[downloads] Supabase returned no data for the published downloads query.");
    throw new Error("Supabase returned no data for the published downloads query.");
  }
  return data.map(rowToDownload);
}, ["public-downloads-v2"], { revalidate: 300, tags: ["downloads"] });

export const getDownloadBySlug = unstable_cache(async (slug: string): Promise<DownloadItem | null> => {
  const all = await getAllDownloads();
  return all.find((d) => d.slug === slug) || null;
}, ["public-download-by-slug"], { revalidate: 1800, tags: ["downloads"] });

/** Manually linked products first (in the order the editor set them),
    then same-category downloads, then padded out with the most recent
    other downloads so the section is never empty. */
export async function getRelatedDownloads(item: DownloadItem, limit = 4): Promise<DownloadItem[]> {
  const all = await getAllDownloads();
  const others = all.filter((d) => d.id !== item.id);
  const manual = item.relatedDownloadIds
    .map((id) => others.find((d) => d.id === id))
    .filter((d): d is DownloadItem => !!d);
  const remaining = others.filter((d) => !manual.includes(d));
  const sameCategory = item.category ? remaining.filter((d) => d.category === item.category) : [];
  const rest = remaining.filter((d) => !sameCategory.includes(d));
  return [...manual, ...sameCategory, ...rest].slice(0, limit);
}

/** The three states you actually see — Free, On Sale, Premium — derived
    from just two fields (price + compareAtPrice) rather than a third tier
    value. An "On Sale" item IS a Premium item, just discounted right now;
    modelling it as its own tier would let it silently disagree with the
    price (e.g. marked On Sale with no discount set). This can't happen. */
export function pricing(item: Pick<DownloadItem, "tier" | "price" | "compareAtPrice">): {
  state: "free" | "sale" | "premium";
  label: string;
  price?: number;
  compareAtPrice?: number;
} {
  if (item.tier === "free") return { state: "free", label: "Free" };

  const onSale = item.compareAtPrice != null && item.price != null && item.compareAtPrice > item.price;
  if (onSale) {
    return {
      state: "sale",
      label: `On Sale — R${item.price!.toLocaleString("en-ZA")}`,
      price: item.price,
      compareAtPrice: item.compareAtPrice,
    };
  }
  return {
    state: "premium",
    label: item.price != null ? `Premium — R${item.price.toLocaleString("en-ZA")}` : "Premium",
    price: item.price,
  };
}

/** Plain string version for places that just need the label (badges etc). */
export function tierLabel(item: Pick<DownloadItem, "tier" | "price" | "compareAtPrice">): string {
  return pricing(item).label;
}
