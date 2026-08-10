import type { BlogPosting, BreadcrumbList, WithContext } from "schema-dts";
import { siteConfig } from "@/config/site";

type PostJsonLdInput = {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  imageUrl?: string | null;
  authorName?: string | null;
  plainBody?: string | null;
};

export function buildBlogPostingJsonLd(
  post: PostJsonLdInput,
): WithContext<BlogPosting> {
  const url = `${siteConfig.url}/blog/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    ...(post.imageUrl
      ? {
          image: [post.imageUrl],
        }
      : {}),
    author: {
      "@type": "Person",
      name: post.authorName || siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    ...(post.plainBody ? { articleBody: post.plainBody } : {}),
  };
}

export function buildBlogBreadcrumbJsonLd(
  title: string,
  slug: string,
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteConfig.url}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${siteConfig.url}/blog/${slug}`,
      },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
