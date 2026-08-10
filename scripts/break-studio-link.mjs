/**
 * Turbopack panics when studio/node_modules/infinitcore-it is a junction
 * back to the repo root (npm nested-install artifact). Remove it before dev/build.
 */
import { existsSync, lstatSync, rmSync } from "node:fs";
import { join } from "node:path";

const linkPath = join(process.cwd(), "studio", "node_modules", "infinitcore-it");

try {
  if (existsSync(linkPath)) {
    const stat = lstatSync(linkPath);
    if (stat.isSymbolicLink() || stat.isDirectory()) {
      rmSync(linkPath, { recursive: true, force: true });
      console.log("Removed studio/node_modules/infinitcore-it junction (Turbopack loop guard).");
    }
  }
} catch (error) {
  console.warn("Could not remove studio/node_modules/infinitcore-it:", error);
}
