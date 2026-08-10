import type { PortableTextBlock } from "@portabletext/react";
import type { SanityImageSource } from "@sanity/image-url";

export type SanityImageWithAlt = SanityImageSource & {
  alt?: string | null;
  asset?: { _ref?: string; _id?: string } | null;
};

export type PostCard = {
  _id: string;
  title: string;
  slug: string | null;
  excerpt: string | null;
  publishedAt: string | null;
  readingTime: string | null;
  category: string | null;
  mainImage: SanityImageWithAlt | null;
};

export type PostDetail = {
  _id: string;
  _updatedAt: string;
  title: string;
  slug: string | null;
  excerpt: string | null;
  publishedAt: string | null;
  readingTime: string | null;
  plainBody: string | null;
  body: PortableTextBlock[] | null;
  mainImage: SanityImageWithAlt | null;
  author: {
    name: string | null;
    slug: string | null;
    image: SanityImageWithAlt | null;
    bio: string | null;
  } | null;
  categories: Array<{ title: string | null; slug: string | null }> | null;
  seo: {
    title: string;
    description: string;
    image: SanityImageWithAlt | null;
    noIndex: boolean;
  } | null;
};

export type PostSlug = { slug: string | null };

export type SitemapPost = {
  href: string | null;
  _updatedAt: string;
};
