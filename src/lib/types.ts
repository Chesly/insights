export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ComparisonRow {
  label: string;
  columnA: string;
  columnB: string;
}

export interface ComparisonTable {
  title?: string;
  columnAHeader: string;
  columnBHeader: string;
  rows: ComparisonRow[];
}

export interface HowToStep {
  name: string;
  text: string;
}

export interface PostFrontmatter {
  title: string;
  description: string;
  category: string;        // primary category (legacy + default display)
  categories?: string[];   // optional multi-category array
  tags: string[];
  author: string;
  authorSlug?: string;
  image: string;
  publishedDate: string;
  modifiedDate: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords: string[];
  featured?: boolean;
  editorsPick?: boolean;
  trending?: boolean;
  draft?: boolean;
  section?: "insights" | "coffee" | "how-to";

  /** AI Search Optimization fields (all optional, backward compatible) */
  aiSummary?: string;
  keyTakeaways?: string[];
  faq?: FaqItem[];
  definitions?: FaqItem[];
  expertInsight?: string;
  comparisonTable?: ComparisonTable;
  pros?: string[];
  cons?: string[];
  relatedTopics?: string[];
  suggestedQuestions?: string[];
  semanticKeywords?: string[];
  howToSteps?: HowToStep[];

  /** Manually curated related product(s) — shown on the article alongside
      the automatic same-category/tag related-article matching, so an
      editor can link a post directly to the product it's selling. */
  relatedDownloadIds?: string[];
  /** Editorially curated related article IDs. */
  relatedPostIds?: string[];

  /** Groups this post into a numbered series (e.g. a 3-part conversation) —
      all optional since most posts don't belong to one. */
  seriesId?: string;
  seriesName?: string;
  seriesSlug?: string;
  seriesOrder?: number;
  /** Every series this post belongs to, with the part number for that series. */
  series?: { id: string; name: string; slug: string; order?: number }[];
}

export interface Post extends PostFrontmatter {
  id: string;
  slug: string;
  content: string;
  readingTime: string;
  allowComments?: boolean;
}

export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  expertise: string[];
  social: {
    website?: string;
    twitter?: string;
    linkedin?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
    github?: string;
  };
  email?: string;
  company?: string;
  location?: string;
  isGuest?: boolean; // true when the byline has no linked CMS profile
}
