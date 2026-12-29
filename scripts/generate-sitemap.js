import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const origin = "https://skandrelaytronics.com";
const staticPaths = [
  "/",
  "/products",
  "/solutions",
  "/industries",
  "/approach",
  "/about",
  "/contact",
  "/resources",
  "/resources/rf-coaxial-cable-assembly-selection",
  "/resources/mil-dtl-38999-harness-specification-checklist",
  "/resources/aerospace-defence-cable-harness-design-checklist",
];

const catalog = await readFile(path.join(projectDirectory, "src", "product-catalog.tsv"), "utf8");
const productSlugs = new Set();
for (const line of catalog.split(/\r?\n/)) {
  if (!line.trim()) {
    continue;
  }
  const [title] = line.split("\t");
  if (title?.trim()) {
    productSlugs.add(
      title.trim().toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    );
  }
}

const urls = [
  ...staticPaths.map((route) => `${origin}${route}`),
  ...[...productSlugs].map((slug) => `${origin}/products/${slug}`),
];
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((url) => `  <url><loc>${url}</loc></url>`),
  "</urlset>",
  "",
].join("\n");

await writeFile(path.join(projectDirectory, "dist", "sitemap.xml"), sitemap);
