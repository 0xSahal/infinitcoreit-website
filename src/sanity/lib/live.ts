import { defineLive } from "next-sanity/live";
import { client } from "./client";

/**
 * Viewer token enables draft perspective + live updates in Draft Mode.
 * Published pages still work without it (CDN). Create one under
 * manage.sanity.io → API → Tokens (Viewer).
 */
export const { sanityFetch, SanityLive } = defineLive({
  client: client.withConfig({
    apiVersion: "2025-08-10",
  }),
  serverToken: process.env.SANITY_API_READ_TOKEN,
  browserToken: process.env.SANITY_API_READ_TOKEN,
});
