/**
 * Seeds author, categories, and the three launch blog posts into Sanity.
 *
 * Requires SANITY_API_READ_TOKEN with Editor (or higher) permissions.
 *
 * Usage:
 *   npm run seed:posts
 */
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "i7lwdi6p";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_READ_TOKEN;

if (!token) {
  console.error(
    "Missing SANITY_API_READ_TOKEN (Editor role) in .env.local. Create one at manage.sanity.io → API → Tokens.",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-08-10",
  token,
  useCdn: false,
});

function blocksFromParagraphs(paragraphs) {
  return paragraphs.map((text) => ({
    _type: "block",
    _key: Math.random().toString(36).slice(2, 10),
    style: "normal",
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: Math.random().toString(36).slice(2, 10),
        marks: [],
        text,
      },
    ],
  }));
}

const AUTHOR_ID = "author-infinitcore";
const CATEGORIES = [
  { _id: "category-hiring", title: "Hiring", slug: "hiring" },
  { _id: "category-careers", title: "Careers", slug: "careers" },
  { _id: "category-engineering", title: "Engineering", slug: "engineering" },
];

const POSTS = [
  {
    _id: "post-choosing-a-recruitment-partner",
    title: "How to tell a real recruitment partner from a resume mill",
    slug: "choosing-a-recruitment-partner",
    excerpt:
      "Most agencies optimize for application volume because it is easy to measure. Here is what to ask before you sign with one.",
    publishedAt: "2026-07-14T09:00:00.000Z",
    categoryId: "category-hiring",
    imageUrl:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=78&auto=format&fit=crop",
    imageAlt:
      "Software engineers working together around a shared table, code open on their laptop screens",
    body: [
      "If an agency's primary boast is how many resumes they submit in a week, treat that as a warning label. Volume is easy to produce. Interviews that lead somewhere are not.",
      "Ask how they choose which roles to pursue for you. A serious partner will talk about fit, location and hiring-manager access, not a spray of applications across every posting with your keywords in it.",
      'Ask what "support until placement" actually means in writing. Fixed introduction caps, disappearing after thirty days, or pressure to accept the first offer are patterns you can spot early if you ask directly.',
      'Finally, ask what they will not do. Honest firms will refuse fabricated experience, borrowed employer logos as "proof," and guarantees no one can keep. If the answers make you uncomfortable, that is useful information before money changes hands.',
    ],
  },
  {
    _id: "post-ats-resume-fundamentals",
    title: "What Applicant Tracking Systems actually do to your resume",
    slug: "ats-resume-fundamentals",
    excerpt:
      "Parsing, keyword scoring and the formatting choices that quietly drop you out of the pile before a human ever opens the file.",
    publishedAt: "2026-07-02T09:00:00.000Z",
    categoryId: "category-careers",
    imageUrl:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=1200&q=78&auto=format&fit=crop",
    imageAlt: "Four colleagues talking and laughing over coffee and a tablet",
    body: [
      "An ATS is not a villainous AI deciding your career. It is mostly software that stores applications, parses text into fields, and helps recruiters search and filter. The damage happens when your file never becomes readable text.",
      "Tables, text boxes, headers that hold your email, and multi-column layouts are common ways to lose contact details or scramble experience. A plain, single-column structure with standard section headings still wins more often than a designed PDF that looks impressive in Preview.",
      'Keywords matter, but stuffing is obvious. Mirror the language of the role you want when it is true. Use terms like "React," "CI/CD," and "stakeholder management" inside bullets that show scope and outcome.',
      "After you edit, paste the resume into a plain-text editor. If the order is nonsense or half your bullets vanished, the parser will struggle too. Fix structure before you polish adjectives.",
    ],
  },
  {
    _id: "post-cloud-cost-basics",
    title: "Cloud costs creep for boring reasons. Here are the four biggest",
    slug: "cloud-cost-basics",
    excerpt:
      "Idle environments, oversized instances, forgotten snapshots and cross-region traffic. None of it is exotic, all of it is expensive.",
    publishedAt: "2026-06-21T09:00:00.000Z",
    categoryId: "category-engineering",
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=78&auto=format&fit=crop",
    imageAlt: "Abstract digital network over a dark globe",
    body: [
      "Cloud bills rarely explode because of one glamorous architecture mistake. They grow because nobody owned the boring leftovers.",
      'Idle non-production environments that run all week for a two-hour demo. Instances sized for a peak that happened once last year. Snapshots and volumes attached to projects that shipped and were never torn down. Data transferred across regions because "default" was easier than thinking.',
      "The fix is ownership more than clever tooling: tag resources, schedule non-prod shutdowns, review rightsizing monthly, and make delete/archive part of the definition of done.",
      "If finance only sees the invoice and engineering only sees the dashboard, the gap between them is where the money goes. Put a name next to each environment, and a date when it should die if nobody claims it.",
    ],
  },
];

async function upsertImageFromUrl(url, filename) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch image ${url}: ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  const contentType = res.headers.get("content-type") || "image/jpeg";
  return client.assets.upload("image", buffer, {
    filename,
    contentType,
  });
}

async function main() {
  console.log(`Seeding ${projectId}/${dataset}…`);

  await client.createOrReplace({
    _id: AUTHOR_ID,
    _type: "author",
    name: "INFINITCORE IT",
    slug: { _type: "slug", current: "infinitcore-it" },
    bio: "Notes from the INFINITCORE IT team on hiring, careers, and engineering practice.",
  });
  console.log("Author ready");

  for (const cat of CATEGORIES) {
    await client.createOrReplace({
      _id: cat._id,
      _type: "category",
      title: cat.title,
      slug: { _type: "slug", current: cat.slug },
    });
  }
  console.log("Categories ready");

  for (const post of POSTS) {
    const asset = await upsertImageFromUrl(
      post.imageUrl,
      `${post.slug}.jpg`,
    );
    await client.createOrReplace({
      _id: post._id,
      _type: "post",
      title: post.title,
      slug: { _type: "slug", current: post.slug },
      excerpt: post.excerpt,
      publishedAt: post.publishedAt,
      author: { _type: "reference", _ref: AUTHOR_ID },
      categories: [{ _type: "reference", _ref: post.categoryId, _key: post.categoryId }],
      mainImage: {
        _type: "image",
        asset: { _type: "reference", _ref: asset._id },
        alt: post.imageAlt,
      },
      body: blocksFromParagraphs(post.body),
      seo: {
        _type: "seo",
        noIndex: false,
      },
    });
    console.log(`Post: ${post.slug}`);
  }

  console.log("Done. Publish drafts in Studio if they appear under Drafts.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
