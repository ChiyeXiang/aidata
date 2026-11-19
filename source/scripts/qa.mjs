import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const failures = [];
const checks = [];
const notes = [];

function check(condition, message) {
  if (condition) checks.push(message);
  else failures.push(message);
}

function filesUnder(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(fullPath) : [fullPath];
  });
}

const packageJsonPath = resolve(root, "package.json");
const viteConfigPath = resolve(root, "vite.config.ts");
const indexPath = resolve(root, "index.html");
const mainPath = resolve(root, "src/main.jsx");
const contentPath = resolve(root, "src/content.js");
const stylesPath = resolve(root, "src/styles.css");
const nginxPath = resolve(root, "nginx.example.conf");
const sitemapPath = resolve(root, "public/sitemap.xml");
const robotsPath = resolve(root, "public/robots.txt");
const distPath = resolve(root, "dist");
const publicPath = resolve(root, "public");

for (const path of [packageJsonPath, viteConfigPath, indexPath, mainPath, contentPath, stylesPath, nginxPath, sitemapPath, robotsPath]) {
  check(existsSync(path), `Required source file exists: ${relative(root, path)}`);
}

const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8"));
check(packageJson.version === "17.0.0", "Package version is 17.0.0");
check(packageJson.scripts?.dev === "vite", "npm run dev uses Vite");
check(packageJson.scripts?.build === "vite build", "npm run build uses Vite static output");
check(packageJson.scripts?.preview === "vite preview", "npm run preview serves dist");
check(packageJson.scripts?.qa === "node scripts/qa.mjs", "npm run qa is available");
check(!/tanstack|nitro|vercel/i.test(JSON.stringify({ dependencies: packageJson.dependencies, devDependencies: packageJson.devDependencies })), "No TanStack Start, Nitro or Vercel runtime dependency");

const viteConfig = readFileSync(viteConfigPath, "utf8");
check(/base:\s*["']\/ai\/data\/["']/.test(viteConfig), "Vite base is /ai/data/");
check(/outDir:\s*["']dist["']/.test(viteConfig), "Vite output directory is dist");

const indexHtml = readFileSync(indexPath, "utf8");
check(indexHtml.includes("https://www.ziwuxx.com/ai/data/"), "Production canonical origin is declared");
check(indexHtml.includes('hreflang="en"') && indexHtml.includes('hreflang="zh-CN"'), "English and Chinese alternate links are declared");
check(indexHtml.includes('name="twitter:card"'), "Social metadata is declared");

const mainSource = readFileSync(mainPath, "utf8");
check(mainSource.includes("shouldLoad ? asset(src) : undefined"), "Off-screen videos defer source assignment");
check(mainSource.includes('preload={priority ? "auto" : "none"}'), "Hero and off-screen video preload policies are separated");
check(!/<video[^>]*\bcontrols(?:\s|=|\/>)/i.test(mainSource), "Video elements do not expose native controls");
check(mainSource.includes("autoPlay") && mainSource.includes("muted") && mainSource.includes("loop") && mainSource.includes("playsInline"), "Videos remain muted, looping and inline");

const sourcePaths = [
  resolve(root, "src/main.jsx"),
  resolve(root, "src/content.js"),
  resolve(root, "src/lab.js"),
  resolve(root, "src/WorkflowLab.jsx"),
  resolve(root, "src/styles.css"),
  resolve(root, "index.html"),
];
const assetPattern = /["'`](\/(?:meridian|brand)\/[^"'`?#]+|\/(?:favicon\.svg|og\.jpg))["'`]/g;
const referencedAssets = new Set();
for (const sourcePath of sourcePaths) {
  const source = readFileSync(sourcePath, "utf8");
  for (const match of source.matchAll(assetPattern)) referencedAssets.add(match[1]);
}
for (const reference of referencedAssets) {
  check(existsSync(resolve(publicPath, reference.slice(1))), `Referenced public asset exists: ${reference}`);
}

const videos = filesUnder(resolve(publicPath, "meridian")).filter((path) => extname(path).toLowerCase() === ".mp4");
check(videos.length === 32, "All 32 Meridian MP4 assets are present");
check(videos.every((path) => statSync(path).size > 100_000), "Every Meridian video contains non-trivial media data");

const ffprobeAvailable = spawnSync("ffprobe", ["-version"], { stdio: "ignore" }).status === 0;
if (ffprobeAvailable) {
  for (const video of videos) {
    const result = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", video], { encoding: "utf8" });
    const duration = Number.parseFloat(result.stdout.trim());
    check(result.status === 0 && Number.isFinite(duration) && duration >= 5, `Video is readable and at least 5 seconds: ${relative(root, video)}`);
  }
} else {
  notes.push("ffprobe is not installed; duration validation was skipped.");
}

const sitemap = readFileSync(sitemapPath, "utf8");
const contentSource = readFileSync(contentPath, "utf8");
const caseSlugs = [...contentSource.matchAll(/slug:\s*["']([^"']+)["']/g)].map((match) => match[1]);
const pagePaths = ["/", "/services", "/methodology", "/delivery", "/work", "/meridian", "/quality", "/future", "/architect", "/lab", "/trust", "/about", "/contact"];
const allPaths = [...pagePaths, ...caseSlugs.map((slug) => `/work/${slug}`)];
const expectedUrls = allPaths.flatMap((path) => {
  const suffix = path === "/" ? "/" : path;
  const zhSuffix = path === "/" ? "/zh" : `/zh${path}`;
  return [`https://www.ziwuxx.com/ai/data${suffix}`, `https://www.ziwuxx.com/ai/data${zhSuffix}`];
});
check(expectedUrls.every((url) => sitemap.includes(`<loc>${url}</loc>`)), "Sitemap includes every English and Chinese page and case route");
check(readFileSync(robotsPath, "utf8").includes("https://www.ziwuxx.com/ai/data/sitemap.xml"), "robots.txt points to the production sitemap");

const nginx = readFileSync(nginxPath, "utf8");
check(nginx.includes("try_files $uri $uri/ /ai/data/index.html"), "Nginx SPA fallback is configured");
check(nginx.includes("Content-Security-Policy") && nginx.includes("X-Content-Type-Options"), "Nginx security headers are configured");
check(nginx.includes("/ai/data/meridian/clips/") && nginx.includes("gzip off"), "Nginx video caching and range-friendly delivery are configured");

const distIndex = resolve(distPath, "index.html");
const distAssets = resolve(distPath, "assets");
check(existsSync(distIndex), "dist/index.html exists");
check(existsSync(distAssets), "dist/assets exists");
if (existsSync(distIndex) && existsSync(distAssets)) {
  const builtHtml = readFileSync(distIndex, "utf8");
  const builtAssets = filesUnder(distAssets);
  check(builtAssets.some((path) => extname(path) === ".js"), "dist/assets contains JavaScript");
  check(builtAssets.some((path) => extname(path) === ".css"), "dist/assets contains CSS");
  check(/\/ai\/data\/assets\/[^"']+\.js/.test(builtHtml), "Built JavaScript uses the /ai/data/ base path");
  check(/\/ai\/data\/assets\/[^"']+\.css/.test(builtHtml), "Built CSS uses the /ai/data/ base path");
  check(existsSync(resolve(distPath, "robots.txt")) && existsSync(resolve(distPath, "sitemap.xml")), "SEO crawler files are copied into dist");
}

console.log(`AxisX V17 QA: ${checks.length} checks passed.`);
for (const note of notes) console.log(`NOTE: ${note}`);
if (failures.length) {
  console.error(`\n${failures.length} check(s) failed:`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}
