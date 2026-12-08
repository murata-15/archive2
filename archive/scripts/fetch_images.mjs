import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = resolve(root, "assets/images");
await mkdir(outputDir, { recursive: true });
const dataSource = await readFile(resolve(root, "js/data.js"), "utf8");
const dataContext = {};
runInNewContext(`${dataSource}\nglobalThis.__PRODUCTS = PRODUCTS;`, dataContext);
const PRODUCTS = dataContext.__PRODUCTS;

function imageFromHtml(html) {
  const tags = [...html.matchAll(/<meta\b[^>]*(?:property|name)=["'](?:og:image|twitter:image)["'][^>]*>/gi)].map((match) => match[0]);
  for (const tag of tags) {
    const content = tag.match(/content=["']([^"']+)["']/i)?.[1];
    if (content) return content.replace(/&amp;/g, "&");
  }
  const linkImage = html.match(/<link\b[^>]*rel=["'][^"']*image_src[^"']*["'][^>]*href=["']([^"']+)["']/i)?.[1];
  return linkImage?.replace(/&amp;/g, "&") || null;
}

for (const product of PRODUCTS) {
  const outPath = resolve(root, product.imagePath);
  try {
    const page = await fetch(product.officialUrl, { headers: { "user-agent": "LipCareArchiveImageFetcher/1.0" }, signal: AbortSignal.timeout(12000) });
    if (!page.ok) throw new Error(`page returned ${page.status}`);
    const imageUrl = imageFromHtml(await page.text());
    if (!imageUrl) throw new Error("no og:image found");
    const imageResponse = await fetch(new URL(imageUrl, product.officialUrl), { headers: { "user-agent": "LipCareArchiveImageFetcher/1.0" }, signal: AbortSignal.timeout(12000) });
    if (!imageResponse.ok) throw new Error(`image returned ${imageResponse.status}`);
    const contentType = imageResponse.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) throw new Error(`unexpected content type: ${contentType}`);
    const bytes = Buffer.from(await imageResponse.arrayBuffer());
    if (!bytes.length) throw new Error("empty image");
    await mkdir(dirname(outPath), { recursive: true });
    await writeFile(outPath, bytes);
    console.log(`Saved ${product.imagePath}`);
  } catch (error) {
    console.warn(`Skipped ${product.shortName}: ${error.message}`);
  }
}
