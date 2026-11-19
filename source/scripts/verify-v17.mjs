import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CASES, STATS } from "../src/content.js";
import { DATA_PRODUCTS, PRODUCT_FAMILIES, buildEnquiry, productRequestPath } from "../src/products.js";
import { DEMO_GUIDES, formatElapsed, resolveDemoId } from "../src/demo-guide.js";

const root = process.cwd();
const temporary = mkdtempSync(join(root, ".verify-v17-"));
const pages = ["/", "/services", "/methodology", "/delivery", "/work", "/meridian", "/quality", "/future", "/architect", "/lab", "/trust", "/about", "/contact", ...CASES.map(item => `/work/${item.slug}`)];
const knownRoutes = new Set(pages);
const escapeHtml = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
const route = (lang, path, search = "") => ({ lang, path, search, navigate() {} });
let rendered = 0;
let enquiries = 0;

function validateLinksAndImages(html) {
  for (const [, attribute] of html.matchAll(/href="([^"]+)"/g)) {
    const href = attribute.replaceAll("&amp;", "&");
    if (!href.startsWith("/ai/data")) continue;
    const url = new URL(href, "https://www.ziwuxx.com");
    let path = url.pathname.slice("/ai/data".length).replace(/^\/zh(?=\/|$)/, "");
    path = path.replace(/\/$/, "") || "/";
    assert(knownRoutes.has(path), `Unresolved internal route: ${href}`);
  }
  for (const [, src] of html.matchAll(/(?:src|data-src|poster)="(\/ai\/data\/[^\"]+)"/g)) {
    assert(existsSync(resolve(root, "public", src.slice("/ai/data/".length))), `Missing page asset: ${src}`);
  }
}

try {
  await build({
    stdin: { contents: 'export { PageContent } from "./src/main.jsx"; export { ProductOverview, ProductExplorer } from "./src/DataProducts.jsx";', resolveDir: root, loader: "js" },
    bundle: true, platform: "node", target: "node20", format: "esm", outfile: join(temporary, "pages.mjs"),
    external: ["react", "react-dom", "react-dom/server", "react-dom/client"],
    loader: { ".jsx": "jsx", ".css": "empty" },
    define: { "import.meta.env.BASE_URL": JSON.stringify("/ai/data/"), "import.meta.env.VITE_ARCHITECT_API_URL": JSON.stringify("") },
    logLevel: "silent",
  });
  const { PageContent, ProductExplorer, ProductOverview } = await import(pathToFileURL(join(temporary, "pages.mjs")).href);
  assert.equal(DATA_PRODUCTS.length, 10);
  assert.equal(new Set(DATA_PRODUCTS.map(product => product.id)).size, 10);
  assert.equal(new Set(DATA_PRODUCTS.map(product => product.caseSlug)).size, CASES.length);
  for (const product of DATA_PRODUCTS) {
    assert(CASES.some(item => item.slug === product.caseSlug), `Product lacks an existing case: ${product.id}`);
    assert(PRODUCT_FAMILIES.some(family => family.id === product.family));
    if (product.demo) assert(DEMO_GUIDES[product.demo]);
  }
  for (const lang of ["en", "zh"]) {
    for (const path of pages) {
      const html = renderToStaticMarkup(React.createElement(PageContent, { route: route(lang, path) }));
      assert(html.includes("<main"), `Page missing main content: ${lang} ${path}`);
      assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `Page must have one primary heading: ${lang} ${path}`);
      validateLinksAndImages(html);
      rendered++;
    }
    const overview = renderToStaticMarkup(React.createElement(ProductOverview, { route: route(lang, "/") }));
    for (const product of DATA_PRODUCTS) {
      assert(overview.includes(escapeHtml(product[lang].title)), `Direction hidden on overview: ${product.id}`);
      const html = renderToStaticMarkup(React.createElement(ProductExplorer, { route: route(lang, "/services", `?product=${product.id}`) }));
      assert.equal((html.match(/aria-pressed="true"/g) || []).length, 1);
      assert(html.includes(`<h2 id="product-detail-title">${escapeHtml(product[lang].title)}</h2>`));
      for (const direction of DATA_PRODUCTS) assert(html.includes(escapeHtml(direction[lang].title)));
      validateLinksAndImages(html);
      for (const intent of ["sample", "pilot"]) {
        const to = productRequestPath(product.id, intent);
        const params = new URL(to, "https://example.com").searchParams;
        const enquiry = buildEnquiry({ productId: params.get("product"), intent: params.get("intent"), lang });
        const mail = new URL(enquiry.emailHref);
        assert.equal(mail.protocol, "mailto:");
        assert.equal(mail.pathname, "kevin@ziwuxx.com");
        assert.equal(mail.searchParams.get("subject"), enquiry.subject);
        assert.equal(mail.searchParams.get("body"), enquiry.body);
        assert(enquiry.body.includes(product[lang].title));
        const contact = renderToStaticMarkup(React.createElement(PageContent, { route: route(lang, "/contact", to.slice(to.indexOf("?"))) }));
        assert(contact.includes(escapeHtml(product[lang].title)));
        assert(contact.includes(escapeHtml(enquiry.emailHref)));
        enquiries++;
      }
    }
    for (const demo of ["finance", "medical", "agent", "swe"]) {
      const html = renderToStaticMarkup(React.createElement(PageContent, { route: route(lang, "/lab", `?demo=${demo}`) }));
      assert(html.includes(escapeHtml(DEMO_GUIDES[demo][lang][0])));
      assert(html.includes(lang === "zh" ? "手动阅读" : "GUIDED READING"));
      assert(html.includes("DEMO / FICTIONAL DATA"));
      assert(html.includes(`product=${demo}&amp;intent=sample`));
      validateLinksAndImages(html);
    }
    const home = renderToStaticMarkup(React.createElement(PageContent, { route: route(lang, "/") }));
    for (const [value] of STATS[lang]) assert(home.includes(value));
  }
  assert.equal(resolveDemoId("?demo=unknown"), "finance");
  assert.equal(resolveDemoId("?demo=swe"), "swe");
  assert.equal(productRequestPath("unknown"), "/contact");
  assert.equal(formatElapsed(65), "01:05");
  assert.equal(formatElapsed(3600), "60:00");
  assert.equal(formatElapsed(-1), "00:00");
  const allSource = ["main.jsx", "WorkflowLab.jsx", "DataProducts.jsx"].map(name => readFileSync(join(root, "src", name), "utf8")).join("\n");
  assert(!/navigator\.clipboard|window\.print\(|download=/.test(allSource), "Unexpected export controls added");
  console.log(`V17 verification passed: ${rendered} bilingual page renders, 20 product selections, ${enquiries} topic-aware email journeys and 8 guided demo entries.`);
  console.log("This checks rendered structure, assets and link/data contracts; it is not browser visual QA.");
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
