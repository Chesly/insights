import { siteConfig } from "./siteConfig";
import type { Post, Author, HowToStep } from "./types";
import type { DownloadItem } from "./downloads";
import { pricing } from "./downloads";
import { faqAnswerToPlainText } from "@/components/FaqAnswer";
import { articleUrl, authorEntityId } from "./article-identity";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    parentOrganization: {
      "@type": "Organization",
      "@id": "https://www.digitalizedart.tech/#organization",
      name: "Digitalized Art (Pty) Ltd",
      legalName: "Digitalized Art (Pty) Ltd",
      url: "https://www.digitalizedart.tech/"
    },
    logo: { "@type": "ImageObject", url: siteConfig.branding.logoHeader },
    image: siteConfig.branding.logoHeader,
    founder: {
      "@type": "Person",
      "@id": "https://chesly.tech/#chesly-silaule",
      name: siteConfig.owner.name,
      url: "https://chesly.tech/founder/"
    },
    sameAs: siteConfig.social.map(({ href }) => href),
    email: siteConfig.contact.email,
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      areaServed: ["Gauteng", "ZA"],
      contactType: "customer service"
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": `${siteConfig.url}/#organization` }
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url
    }))
  };
}

export function productSchema(
  item: DownloadItem,
  reviews: { rating: number }[]
) {
  const p = pricing(item);
  const avgRating =
    reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${siteConfig.url}/tools/${item.slug}/#product`,
    name: item.name,
    description: item.metaDescription || item.description,
    image: [item.thumbnailUrl, ...item.galleryImages].filter(Boolean),
    category: item.category,
    brand: { "@type": "Brand", name: siteConfig.shortName },
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/tools/${item.slug}`,
      priceCurrency: "ZAR",
      price: p.state === "free" ? 0 : p.price ?? 0,
      availability: "https://schema.org/InStock",
      seller: { "@id": `${siteConfig.url}/#organization` },
      // Instant digital delivery — no physical shipping, but Google's
      // Merchant Listings validator requires this field regardless.
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "ZAR" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "ZA" },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" }
        }
      },
      // No refunds once a digital file has been downloaded — see /terms.
      // Genuine technical-fault cases are still handled manually via
      // contact, this just reflects the stated public policy.
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "ZA",
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
        merchantReturnLink: `${siteConfig.url}/terms#refunds`
      }
    },
    ...(avgRating !== undefined && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: Number(avgRating.toFixed(1)),
        reviewCount: reviews.length
      }
    })
  };
}

export function personSchema(author: Author) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": authorEntityId(siteConfig.url, author.slug),
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    image: author.image,
    url: `${siteConfig.url}/author/${author.slug}`,
    knowsAbout: author.expertise,
    worksFor: { "@id": `${siteConfig.url}/#organization` },
    sameAs: [...new Set([...Object.values(author.social).filter(Boolean), ...(author.slug === "chesly-silaule" ? ["https://chesly.tech/founder/"] : [])])]
  };
}

export function articleSchema(post: Post, authorUrl?: string) {
  const canonical = articleUrl(siteConfig.url, post);
  const authorName = post.author || siteConfig.owner.name;
  const authorSlug = authorName === siteConfig.owner.name ? "chesly-silaule" : post.authorSlug === "chesly-silaule" ? undefined : post.authorSlug;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonical}/#article`,
    headline: post.title,
    description: post.description,
    image: [post.image],
    thumbnailUrl: post.image,
    author: {
      "@type": "Person",
      ...(authorSlug && { "@id": authorEntityId(siteConfig.url, authorSlug) }),
      name: authorName,
      url: authorUrl
    },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    datePublished: post.publishedDate,
    dateModified: post.modifiedDate || post.publishedDate,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    articleSection: post.category,
    keywords: [...(post.keywords || []), ...(post.semanticKeywords || [])].join(", "),
    inLanguage: siteConfig.language,
    isAccessibleForFree: true
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: faqAnswerToPlainText(f.answer) }
    }))
  };
}

export function howToSchema(name: string, steps: HowToStep[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    step: steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.name,
      text: step.text
    }))
  };
}

export function webApplicationSchema(app: {
  name: string;
  url: string;
  description: string;
  applicationCategory: string;
  featureList: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: app.name,
    url: app.url,
    description: app.description,
    applicationCategory: app.applicationCategory,
    operatingSystem: "Any",
    inLanguage: siteConfig.language,
    offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
    featureList: app.featureList,
    publisher: { "@id": `${siteConfig.url}/#organization` }
  };
}

export function collectionPageSchema(name: string, url: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url,
    description,
    isPartOf: { "@id": `${siteConfig.url}/#website` }
  };
}

export function itemListSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: item.url
    }))
  };
}
