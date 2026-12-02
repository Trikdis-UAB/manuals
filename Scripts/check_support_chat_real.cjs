// The real chat window, before a merge (2026-12-01).
//
// Chatwoot lets only docs.trikdis.com frame its window, so a local build or a Netlify preview
// always ends in the "didn't load" line. Here the browser is given the local build (site/)
// as https://docs.trikdis.com, and the real chat.trikdis.com answers. Each check clicks a way
// in (the home invitation in en/lt/es/ru, a section button, the corner button on a phone in
// dark mode) and reads the chat's first screen.
//
// It only opens the chat: it never types or sends. Chatwoot still notes an anonymous visitor
// for each opening, as for any visitor who opens the chat. Every other host (analytics, fonts)
// is blocked, so nothing is counted, and the cookie banner is answered with Reject.
// Local builds keep the chat behind ?chat_preview=1 (netlify.toml turns that off for the live
// site), so the pages are opened with it.
//
//   npm run build:docs
//   node Scripts/check_support_chat_real.cjs [out-dir]   (PLAYWRIGHT_CHANNEL=chrome for installed Chrome)
const { chromium } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const SITE = path.resolve(process.env.SUPPORT_CHAT_SITE_DIR || "site");
const OUT = path.resolve(process.argv[2] || "artifacts/ui/support-chat-real");
const ORIGIN = "https://docs.trikdis.com";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "application/javascript", ".css": "text/css",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml",
  ".json": "application/json", ".woff2": "font/woff2", ".woff": "font/woff", ".webp": "image/webp",
  ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain" };

function localFile(url) {
  let file = path.join(SITE, decodeURIComponent(new URL(url).pathname));
  if (!file.startsWith(SITE)) return null;
  try {
    if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  } catch (e) {
    return null;
  }
  return fs.existsSync(file) ? file : null;
}

// Records the cookieless analytics events the page reports (their sending is blocked anyway).
const ANALYTICS_SPY = `(() => {
  const calls = window.__cookielessCalls = [];
  let real;
  Object.defineProperty(window, "trikdocsAnalytics", { configurable: true,
    get() { return real; },
    set(value) {
      real = value;
      if (!value || typeof value !== "object") return;
      let fn = value.cookieless;
      Object.defineProperty(value, "cookieless", { configurable: true,
        get() { return function (name, props) { calls.push([name, props]); return fn && fn.apply(this, arguments); }; },
        set(next) { fn = next; } });
    } });
})();`;

async function openPage(browser, url, options = {}) {
  const net = { chat: 0, blocked: new Set(), errors: [] };
  const context = await browser.newContext({ viewport: options.viewport || { width: 1280, height: 900 },
    colorScheme: options.colorScheme || "light" });
  await context.addInitScript(ANALYTICS_SPY);
  await context.route("**/*", (route) => {
    const url = route.request().url();
    const host = new URL(url).hostname;
    if (host === "docs.trikdis.com") {
      const file = localFile(url);
      if (!file) return route.fulfill({ status: 404, contentType: "text/plain", body: "not found" });
      return route.fulfill({ status: 200, contentType: TYPES[path.extname(file)] || "application/octet-stream",
        body: fs.readFileSync(file) });
    }
    if (host === "chat.trikdis.com") {
      net.chat += 1;
      return route.continue();
    }
    net.blocked.add(host);
    return route.abort();
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => net.errors.push(String(error).slice(0, 200)));
  await page.goto(ORIGIN + url + "?chat_preview=1", { waitUntil: "load" });
  const reject = page.locator(".md-consent button", { hasText: "Reject" });
  try {
    await reject.first().click({ timeout: 4000 });
  } catch (e) { /* no banner */ }
  return { context, page, net };
}

async function widgetOpen(page) {
  return page.evaluate(() => {
    const holder = document.querySelector(".woot-widget-holder");
    return !!(holder && !holder.classList.contains("woot--hide") && holder.getBoundingClientRect().height > 100);
  });
}

async function firstScreen(page) {
  const frame = page.frames().find((f) => /chat\.trikdis\.com\/widget/.test(f.url()));
  if (!frame) return "";
  try {
    await frame.waitForFunction(() => document.body && document.body.innerText.trim().length > 40, null,
      { timeout: 15000 });
  } catch (e) { /* report what is there */ }
  await page.waitForTimeout(1200);
  return (await frame.evaluate(() => document.body.innerText)).replace(/\n{2,}/g, "\n").trim();
}

async function clickAndOpen(page, net, selector, name) {
  const r = { chatRequestsBeforeClick: net.chat };
  const button = page.locator(selector).first();
  await button.scrollIntoViewIfNeeded();
  r.label = (await button.innerText()).trim();
  const t0 = Date.now();
  await button.click();
  await page.waitForTimeout(250);
  r.labelWhileLoading = (await button.innerText()).trim();
  while (Date.now() - t0 < 20000 && !(await widgetOpen(page))) {
    await page.waitForTimeout(100);
  }
  r.opened = await widgetOpen(page);
  r.openMs = r.opened ? Date.now() - t0 : null;
  r.labelAfter = (await button.count()) ? (await button.innerText({ timeout: 2000 })).trim() : "(replaced by Chatwoot's button)";
  r.failedNote = await page.locator("#trikdocs-chat-failed").count();
  r.firstScreen = await firstScreen(page);
  r.events = (await page.evaluate(() => window.__cookielessCalls || [])).map(([n, p]) => n + " " + JSON.stringify(p));
  r.pageErrors = net.errors;
  await page.screenshot({ path: path.join(OUT, name + ".png") });
  return r;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || undefined, headless: true });
  const results = {};
  for (const lang of ["en", "lt", "es", "ru"]) {
    const { context, page, net } = await openPage(browser, `/${lang}/`);
    await page.waitForSelector(".trikdocs-chat-invite__button", { timeout: 10000 });
    results[`home-${lang}`] = await clickAndOpen(page, net, ".trikdocs-chat-invite__button", `home-${lang}`);
    if (lang === "en") {
      // Someone who opened the chat once gets it back on the next page, without a click.
      const before = net.chat;
      await page.reload({ waitUntil: "load" });
      await page.waitForTimeout(6000);
      results["home-en"].backAfterReload = net.chat > before
        && (await page.locator("#chatwoot_live_chat_widget").count()) > 0;
    }
    await context.close();
  }
  const sections = [["section-lt-g16", "/lt/alarm-communicators/cellular/g16/"],
                    ["section-en-sp3", "/en/control-panels/sp3/"],
                    ["section-es-g17f", "/es/alarm-communicators/fire-panels/g17f/"]];
  for (const [name, url] of sections) {
    const { context, page, net } = await openPage(browser, url);
    await page.waitForSelector(".trikdocs-chat-ask", { timeout: 10000 });
    results[name] = await clickAndOpen(page, net, ".trikdocs-chat-ask", name);
    await context.close();
  }
  {
    const { context, page, net } = await openPage(browser, "/en/alarm-communicators/cellular/get/",
      { viewport: { width: 390, height: 844 }, colorScheme: "dark" });
    await page.waitForSelector("#trikdocs-chat-launcher", { timeout: 10000 });
    results["corner-mobile-dark-en"] = await clickAndOpen(page, net, "#trikdocs-chat-launcher", "corner-mobile-dark-en");
    await context.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify(results, null, 2));

  let failed = 0;
  for (const [name, r] of Object.entries(results)) {
    const problems = [];
    if (r.chatRequestsBeforeClick !== 0) problems.push("Chatwoot loaded before the click");
    if (r.labelWhileLoading === r.label) problems.push("the button didn't say the chat is opening");
    if (!r.opened) problems.push("the chat window didn't open within 20 s");
    if (r.failedNote) problems.push("the \"didn't load\" line is showing");
    if (!/Joy/.test(r.firstScreen)) problems.push("the first screen doesn't introduce Joy");
    if (r.backAfterReload === false) problems.push("the chat didn't come back after a reload");
    if (r.pageErrors.length) problems.push("page errors: " + r.pageErrors.join(" | "));
    failed += problems.length ? 1 : 0;
    console.log(`${problems.length ? "FAIL" : "ok  "} ${name}: ${r.opened ? `opened in ${r.openMs} ms` : "not opened"}`
      + (problems.length ? ` (${problems.join("; ")})` : ""));
    console.log("     " + r.firstScreen.split("\n")[0]);
  }
  console.log(`Screenshots and results.json in ${OUT}`);
  process.exit(failed ? 1 : 0);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
