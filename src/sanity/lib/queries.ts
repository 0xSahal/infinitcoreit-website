import { defineQuery } from "next-sanity";

const postCardFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  "readingTime": round(length(pt::text(body)) / 5 / 180) + " min read",
  "category": categories[0]->title,
  mainImage{
    ...,
    "alt": coalesce(alt, "")
  }
`;

export const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && seo.noIndex != true]
  | order(publishedAt desc) {
    ${postCardFields}
  }
`);

export const POSTS_LIMIT_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && seo.noIndex != true]
  | order(publishedAt desc)[0...3] {
    ${postCardFields}
  }
`);

export const POST_SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)]{
    "slug": slug.current
  }
`);

export const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0]{
    _id,
    _updatedAt,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    "readingTime": round(length(pt::text(body)) / 5 / 180) + " min read",
    "plainBody": pt::text(body),
    body,
    mainImage{
      ...,
      "alt": coalesce(alt, "")
    },
    author->{
      name,
      "slug": slug.current,
      image,
      bio
    },
    categories[]->{
      title,
      "slug": slug.current
    },
    "seo": {
      "title": coalesce(seo.title, title, ""),
      "description": coalesce(seo.description, excerpt, ""),
      "image": coalesce(seo.image, mainImage),
      "noIndex": seo.noIndex == true
    }
  }
`);

export const SITEMAP_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && seo.noIndex != true]{
    "href": "/blog/" + slug.current,
    _updatedAt
  }
`);
