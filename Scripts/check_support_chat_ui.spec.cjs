const { test, expect, chromium } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const BASE_URL = (process.env.SUPPORT_CHAT_BASE_URL || "http://docs.trikdis.com:8013").replace(/\/+$/, "");
const ARTIFACT_DIR =
  process.env.SUPPORT_CHAT_ARTIFACT_DIR || path.join(process.cwd(), "artifacts/ui/support-chat");
const HOST_RULE = "MAP docs.trikdis.com 127.0.0.1";
const CHATWOOT_SDK_URL = "https://chat.trikdis.com/packs/js/sdk.js";
// The stub's stand-in for Chatwoot's frame in "slow-frame" mode: answered after a delay.
const STUB_FRAME_URL = "https://chat.trikdis.com/stub-frame";
const STUB_FRAME_HTML = "<!doctype html><title>stub</title><script>parent.postMessage('stub-frame-loaded', '*')</script>";
const LAUNCHER = "#trikdocs-chat-launcher";

function ensureArtifactsDir() {
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
}

// Stands in for Chatwoot's sdk.js: records calls, draws a fake bubble and, like the
// real widget, announces "chatwoot:ready" a moment after run().
// mode: "ready" (announces chatwoot:ready 300 ms after run), "never" (never does), "reload" (draws
// a frame like Chatwoot's and announces ready only when that frame loads a second time) or
// "slow-frame" (draws a frame from STUB_FRAME_URL and announces ready when it has loaded; withPage
// holds the first answer back: options.sdk "slow-frame" 3 s, "hung-frame" 6 s). Like Chatwoot's,
// the frame tells the page it has loaded by a message.
function chatwootStubScript({ mode = "ready" } = {}) {
  return `
    (function () {
      var calls = [];
      var attrs = [];
      window.__CHATWOOT_STUB__ = { calls: calls, attrs: attrs };
      window.chatwootSDK = {
        run: function (options) {
          calls.push("run:" + options.baseUrl + ":" + (options.websiteToken ? "token" : "no-token"));
          var bubble = document.createElement("div");
          bubble.id = "chatwoot-stub-bubble";
          bubble.className = "woot-widget-bubble";
          bubble.setAttribute("data-open", "false");
          bubble.style.cssText = "position:fixed;right:30px;bottom:30px;width:40px;height:40px;z-index:3";
          bubble.addEventListener("click", function () {
            window.$chatwoot.toggle(window.$chatwoot.isOpen ? "close" : "open");
          });
          document.body.appendChild(bubble);
          window.$chatwoot = {
            isOpen: false,
            // Like Chatwoot's onBubbleClick: no change, no event.
            toggle: function (state) {
              calls.push("toggle:" + state);
              var open = state === "open";
              if (window.$chatwoot.isOpen === open) { return; }
              window.$chatwoot.isOpen = open;
              bubble.setAttribute("data-open", open ? "true" : "false");
              window.dispatchEvent(new Event(open ? "chatwoot:opened" : "chatwoot:closed"));
            },
            setLocale: function (locale) { calls.push("setLocale:" + locale); },
            setConversationCustomAttributes: function (given) {
              var attrs = given;
              window.__CHATWOOT_STUB__.attrs.push(given);
              calls.push("attrs:" + attrs.docs_page + ":" + attrs.docs_lang
                + (attrs.docs_placement ? ":" + attrs.docs_placement : "")
                + (attrs.docs_section ? ":" + attrs.docs_section : ""));
            }
          };
          if ("${mode}" === "ready") {
            setTimeout(function () { window.dispatchEvent(new Event("chatwoot:ready")); }, 300);
          } else if ("${mode}" === "reload" || "${mode}" === "slow-frame") {
            var frame = document.createElement("iframe");
            frame.id = "chatwoot_live_chat_widget";
            var loads = 0;
            var readyAt = "${mode}" === "reload" ? 2 : 1;
            window.addEventListener("message", function (event) {
              if (event.data !== "stub-frame-loaded") { return; }
              loads += 1;
              window.__CHATWOOT_STUB__.frameLoads = loads;
              if (loads >= readyAt) { window.dispatchEvent(new Event("chatwoot:ready")); }
            });
            frame.src = "${mode}" === "reload" ? "data:text/html," + encodeURIComponent(${JSON.stringify(STUB_FRAME_HTML)})
                                              : "${STUB_FRAME_URL}";
            document.body.appendChild(frame);
          }
        }
      };
    })();
  `;
}

// The teaser's waits (2 min of reading, 15 s between returns, 5 s after an overlay) are shortened
// in tests; null keeps the real ones.
// options.sdk: "stub" (default), "fail-once" (the first request for sdk.js fails, later ones get the
// stub) or "never-ready" (the stub runs but never announces chatwoot:ready); options.record: collect
// every cookieless analytics event from the start in window.__cookielessSent; options.chatTiming:
// window.__trikdocsChatTiming.
async function withPage(run, teaserTiming = { dwellMs: 0, returnGapMs: 300, quietMs: 300 }, options = {}) {
  const browser = await chromium.launch({
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    args: [`--host-resolver-rules=${HOST_RULE}`]
  });
  const context = await browser.newContext();
  if (teaserTiming) {
    await context.addInitScript((timing) => { window.__trikdocsTeaserTiming = timing; }, teaserTiming);
  }
  // The second sending of the page attributes after "ready" is off unless a test asks for it.
  await context.addInitScript((timing) => { window.__trikdocsChatTiming = timing; },
                              Object.assign({ retagMs: -1 }, options.chatTiming || {}));
  if (options.record) {
    // analytics-cookieless.js stays off on the test host but first sets a no-op recorder; keep ours.
    await context.addInitScript(() => {
      window.__cookielessSent = [];
      const recorder = { cookieless: (name, props) => window.__cookielessSent.push([name, props]) };
      Object.defineProperty(window, "trikdocsAnalytics", { configurable: true, get: () => recorder, set: () => {} });
    });
  }
  let sdkRequests = 0;
  let frameRequests = 0;
  const page = await context.newPage();
  const requests = [];

  // respond.io lapsed on 2026-10-05: anything from it would be a leftover. Fail loudly.
  await page.route(/https:\/\/[^/]*respond\.io\//, async (route) => {
    requests.push(`UNEXPECTED ${route.request().url()}`);
    await route.abort();
  });
  await page.route(/https:\/\/chat\.trikdis\.com\//, async (route) => {
    const url = route.request().url();
    if (url === CHATWOOT_SDK_URL) {
      requests.push(url);
      sdkRequests += 1;
      if (options.sdk === "fail-once" && sdkRequests === 1) {
        await route.abort();
        return;
      }
      if (options.sdk === "slow-fail-once" && sdkRequests === 1) {
        await new Promise((resolve) => setTimeout(resolve, 2500));  // fails after the timeout
        await route.abort();
        return;
      }
      const mode = { "never-ready": "never", "ready-on-reload": "reload", "slow-frame": "slow-frame",
                     "hung-frame": "slow-frame" }[options.sdk] || "ready";
      await route.fulfill({ body: chatwootStubScript({ mode }),
                            contentType: "application/javascript", status: 200 });
      return;
    }
    if (url === STUB_FRAME_URL && (options.sdk === "slow-frame" || options.sdk === "hung-frame")) {
      requests.push(url);
      frameRequests += 1;
      // slow: after the first (shortened) timeout, before the one a second click starts;
      // hung: past the test's three timeouts. Later requests: at once.
      const hold = frameRequests > 1 ? 0 : (options.sdk === "slow-frame" ? 3000 : 6000);
      await new Promise((resolve) => setTimeout(resolve, hold));
      try {
        await route.fulfill({ body: STUB_FRAME_HTML, contentType: "text/html", status: 200 });
      } catch (error) {
        // the frame was reloaded (or the page closed) meanwhile
      }
      return;
    }
    requests.push(`UNEXPECTED ${url}`);
    await route.abort();
  });

  try {
    await run({ browser, context, page, requests });
  } finally {
    await context.close();
    await browser.close();
  }
}

// The cookie-consent banner covers the chat button until the visitor answers it.
async function answerConsent(page) {
  const reject = page.locator(".md-consent button", { hasText: "Reject" });
  await reject.waitFor({ state: "visible", timeout: 5000 });
  await reject.click();
  await page.waitForLoadState("domcontentloaded");
}

// What would reach the cookieless analytics (they stay off on the test host).
async function recordCookieless(page) {
  await page.evaluate(() => {
    window.__cookielessSent = [];
    window.trikdocsAnalytics = window.trikdocsAnalytics || {};
    window.trikdocsAnalytics.cookieless = (name, props) => window.__cookielessSent.push([name, props]);
  });
  return () => page.evaluate(() => window.__cookielessSent.filter(([name]) => name.startsWith("joy_teaser")));
}

// A search the visitor settled on, as pagefind-modal-search.js announces it.
async function searchSettled(page, scope, term) {
  await page.evaluate(([s, t]) => {
    window.dispatchEvent(new CustomEvent("trikdocs:search-settled", { detail: { scope: s, term: t } }));
  }, [scope, term]);
}

async function chatState(page) {
  return page.evaluate(() => ({
    chat: window.__TRIKDOCS_CHAT__ || null,
    chatwoot: window.__CHATWOOT_STUB__ || null,
    launcher: !!document.getElementById("trikdocs-chat-launcher")
  }));
}

test.describe("Support chat rollout", () => {
  test("stays hidden until the preview gate is on, then loads Chatwoot only on click", async () => {
    ensureArtifactsDir();

    await withPage(async ({ page, requests }) => {
      await page.goto(`${BASE_URL}/en/`, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => !!window.__TRIKDOCS_CHAT__);

      let state = await chatState(page);
      expect(state.chat.hostMatched).toBeTruthy();
      expect(state.chat.permitted).toBeFalsy();
      expect(state.chat.reason).toBe("preview-gated");
      expect(state.launcher).toBeFalsy();
      expect(await page.locator(".trikdocs-chat-invite").isHidden()).toBe(true);
      expect(requests).toEqual([]);

      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await page.waitForFunction(() => !window.location.search.includes("chat_preview"));
      state = await chatState(page);
      expect(requests).toEqual([]);

      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      expect(requests).toEqual([]);
      // Joy's face on the launcher; no invitation on the home page.
      expect(await page.evaluate(() => document.querySelector("#trikdocs-chat-launcher img").getAttribute("src")))
        .toMatch(/\/images\/joy-avatar\.svg$/);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, "chatwoot-launcher.png"), fullPage: false });

      await page.click(LAUNCHER);
      expect(await page.$("#trikdocs-chat-teaser")).toBeNull();
      await expect
        .poll(async () => page.evaluate(() => {
          const bubble = document.getElementById("chatwoot-stub-bubble");
          return bubble ? bubble.getAttribute("data-open") : null;
        }))
        .toBe("true");
      state = await chatState(page);
      expect(state.chatwoot.calls).toEqual(["run:https://chat.trikdis.com:token", "setLocale:en", "attrs:/en/:en:launcher", "toggle:open"]);
      expect(requests).toEqual([CHATWOOT_SDK_URL]);
      expect(await page.evaluate(() => window.chatwootSettings.showPopoutButton)).toBe(true);
      // The chat's first screen in the page's language, with no promise of seconds.
      const settings = await page.evaluate(() => window.chatwootSettings);
      expect(settings.welcomeTitle).toBe("Hi, I'm Joy, the TRIKDIS AI assistant");
      expect(settings.availableMessage).toContain("around the clock");
      expect(JSON.stringify(settings)).not.toMatch(/second/i);
      expect(state.launcher).toBeFalsy();
      expect(await page.evaluate(() => localStorage.getItem("trikdocs-chat-engaged"))).toBe("1");

      // A later full page load restores the widget (closed), in the page's language.
      await page.goto(`${BASE_URL}/lt/`, { waitUntil: "domcontentloaded" });
      await expect.poll(async () => ((await chatState(page)).chatwoot || { calls: [] }).calls.length).toBe(3);
      state = await chatState(page);
      expect(state.chat.restored).toBeTruthy();
      expect(state.chatwoot.calls).toEqual(["run:https://chat.trikdis.com:token", "setLocale:lt", "attrs:/lt/:lt"]);
      expect(state.launcher).toBeFalsy();
      expect(requests.filter((url) => url.startsWith("UNEXPECTED"))).toEqual([]);
    });
  });

  // 2026-10-12: a chat's start goes to Google Analytics (joy_chat_started, with the chat's
  // number) only when the visitor accepted the analytics cookies, and only once per chat.
  test("counts a chat's start in analytics only with consent, and only once", async () => {
    for (const choice of ["Accept", "Reject"]) {
      await withPage(async ({ page }) => {
        await page.route(/googletagmanager\.com/, (route) =>
          route.fulfill({ body: "", contentType: "application/javascript", status: 200 }));
        await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
        const button = page.locator(".md-consent button", { hasText: choice });
        await button.waitFor({ state: "visible", timeout: 5000 });
        await button.click();
        await page.waitForLoadState("domcontentloaded");
        await page.waitForSelector(LAUNCHER, { state: "visible" });
        await page.click(LAUNCHER);
        await expect.poll(async () => ((await chatState(page)).chatwoot || { calls: [] }).calls.length).toBe(4);
        const [sent, cookieless] = await page.evaluate(() => {
          // The cookieless analytics stay off on localhost; record what would reach them.
          const cookielessSent = [];
          window.trikdocsAnalytics.cookieless = (name, props) => cookielessSent.push([name, props]);
          // 2026-11-29: only the visitor's own message (message_type 0) starts a chat; Joy's reply
          // (1) and activity lines (2) arrive the same way.
          for (const [id, type] of [[42, 1], [42, 0], [42, 0], [43, 2], [43, 0], [44, 1]]) {
            window.dispatchEvent(new CustomEvent("chatwoot:on-message",
                                                 { detail: { conversation_id: id, message_type: type } }));
          }
          return [(window.dataLayer || [])
            .map((entry) => Array.from(entry))
            .filter((args) => args[0] === "event" && args[1] === "joy_chat_started")
            .map((args) => args[2]), cookielessSent];
        });
        // 2026-10-19: the cookieless analytics count each chat once too, with or without consent.
        expect(cookieless).toEqual([["joy_chat_started", { chat_id: "42", chat_lang: "en", via: "launcher", device: "desktop" }],
                                    ["joy_chat_started", { chat_id: "43", chat_lang: "en", via: "launcher", device: "desktop" }]]);
        if (choice === "Accept") {
          expect(sent).toEqual([{ chat_id: "42", chat_lang: "en" }, { chat_id: "43", chat_lang: "en" }]);
        } else {
          expect(sent).toEqual([]);
          expect(await page.evaluate(() => typeof window.dataLayer)).toBe("undefined");
        }
      });
    }
  });

  test("a search with no results invites once the search closes, in the page language; dismissed stays closed", async () => {
    await withPage(async ({ page, requests }) => {
      await page.goto(`${BASE_URL}/lt/alarm-communicators/cellular/get/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      const sent = await recordCookieless(page);
      await page.evaluate(() => { document.getElementById("__search").checked = true; });
      await searchSettled(page, "none", "gnybtas x9");
      await page.waitForTimeout(1500);
      expect(await page.$("#trikdocs-chat-teaser")).toBeNull();  // not while the search is open
      await page.evaluate(() => { document.getElementById("__search").checked = false; });
      await page.waitForSelector("#trikdocs-chat-teaser", { state: "visible" });
      expect(await page.textContent("#trikdocs-chat-teaser")).toContain("Klausimų apie GET? Klauskite Joy, mūsų DI asistentės.");
      await page.click("#trikdocs-chat-teaser .trikdocs-chat-teaser-close");
      expect(await page.$("#trikdocs-chat-teaser")).toBeNull();
      expect((await chatState(page)).launcher).toBe(true);
      const names = (await sent()).map(([name]) => name);
      expect(names).toEqual(["joy_teaser_eligible", "joy_teaser_shown", "joy_teaser_action"]);
      expect(JSON.stringify(await sent())).not.toContain("gnybtas");  // the search term never leaves the page

      await page.goto(`${BASE_URL}/lt/alarm-communicators/cellular/gt/`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await searchSettled(page, "none", "kitas");
      await page.waitForTimeout(1500);
      expect(await page.$("#trikdocs-chat-teaser")).toBeNull();
      expect(requests).toEqual([]);
    });
  });

  test("clears the preview gate, respects the host list, and hides the launcher offline", async () => {
    ensureArtifactsDir();

    await withPage(async ({ page, requests }) => {
      await page.goto(`${BASE_URL}/lt/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(LAUNCHER, { state: "visible" });

      await page.evaluate(() => window.dispatchEvent(new Event("offline")));
      await expect.poll(async () => (await chatState(page)).launcher).toBe(false);

      await page.evaluate(() => window.dispatchEvent(new Event("online")));
      await expect.poll(async () => (await chatState(page)).launcher).toBe(true);

      await page.goto(`${BASE_URL}/lt/?chat_preview=0`, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => !!window.__TRIKDOCS_CHAT__);

      const state = await chatState(page);
      expect(state.chat.previewEnabled).toBeFalsy();
      expect(state.chat.permitted).toBeFalsy();
      expect(state.launcher).toBeFalsy();
      expect(requests).toEqual([]);
    });

    await withPage(async ({ page, requests }) => {
      const localUrl = BASE_URL.replace("docs.trikdis.com", "127.0.0.1");
      await page.goto(`${localUrl}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => !!window.__TRIKDOCS_CHAT__);

      const state = await chatState(page);
      expect(state.chat.hostMatched).toBeFalsy();
      expect(state.chat.reason).toBe("host-mismatch");
      expect(state.launcher).toBeFalsy();
      expect(requests).toEqual([]);
    });
  });

  test("no invitation for time on a page alone, on the home page, or after the PDF", async () => {
    await withPage(async ({ page }) => {
      await page.goto(`${BASE_URL}/en/alarm-communicators/cellular/get/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await page.evaluate(() => window.scrollTo(0, 3000));
      await page.waitForTimeout(3000);
      expect(await page.$("#trikdocs-chat-teaser")).toBeNull();
    }, null);
    await withPage(async ({ page }) => {
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await searchSettled(page, "none", "x");
      await page.waitForTimeout(1500);
      expect(await page.$("#trikdocs-chat-teaser")).toBeNull();

      await page.goto(`${BASE_URL}/en/alarm-communicators/cellular/get/`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await page.evaluate(() => {
        const link = document.createElement("a");
        link.href = "/en/alarm-communicators/cellular/get/GET.pdf";
        link.addEventListener("click", (event) => event.preventDefault());
        document.querySelector(".md-content").appendChild(link);
        link.click();
      });
      await searchSettled(page, "none", "y");
      await page.waitForTimeout(1500);
      expect(await page.$("#trikdocs-chat-teaser")).toBeNull();
    });
  });

  test("coming back twice to the wiring section invites about wiring, once a visit", async () => {
    await withPage(async ({ page, requests }) => {
      await page.goto(`${BASE_URL}/en/alarm-communicators/cellular/get/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      // answering the cookie banner reloads the page: scroll only the page that stays
      await page.waitForLoadState("load");
      await page.waitForTimeout(1000);
      // "instant": the theme scrolls smoothly, and a long smooth scroll would still be running
      const toWiring = () => page.evaluate(() => {
        const heading = [...document.querySelectorAll(".md-content h2")].find((h) => /wiring/i.test(h.textContent));
        window.scrollTo({ top: heading.getBoundingClientRect().top + window.scrollY - 100, behavior: "instant" });
      });
      const toTop = () => page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await toWiring(); await page.waitForTimeout(600);
      await toTop(); await page.waitForTimeout(600);
      await toWiring(); await page.waitForTimeout(600);
      expect(await page.$("#trikdocs-chat-teaser")).toBeNull();  // one return isn't enough
      await toTop(); await page.waitForTimeout(600);
      await toWiring();
      await page.waitForSelector("#trikdocs-chat-teaser", { state: "visible" });
      expect(await page.textContent("#trikdocs-chat-teaser")).toContain("Questions about GET wiring? Ask Joy, our AI assistant.");
      ensureArtifactsDir();
      await page.waitForTimeout(800);  // after its fade-in
      await page.screenshot({ path: path.join(ARTIFACT_DIR, "teaser-wiring.png"), fullPage: false });

      await page.goto(`${BASE_URL}/en/alarm-communicators/cellular/gt/`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await page.evaluate(() => window.scrollTo(0, 1500));
      await page.waitForTimeout(2000);
      expect(await page.$("#trikdocs-chat-teaser")).toBeNull();
      expect(requests).toEqual([]);
    });
  });
  // 2026-11-29: the ways in say what to ask about and that Joy is an AI, and every step is
  // counted (placement, language, device; never what the visitor typed).
  const sentEvents = (page, prefix = "joy_") => page.evaluate(
    (p) => window.__cookielessSent.filter(([name]) => name.startsWith(p) && !name.startsWith("joy_teaser")), prefix);

  test("the corner button and the home invitation say what to ask, in the page language; each step is counted", async () => {
    await withPage(async ({ page, requests }) => {
      await page.goto(`${BASE_URL}/lt/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      expect(await page.textContent(LAUNCHER)).toContain("Klauskite DI asistentės");
      expect(await page.textContent(LAUNCHER)).toContain("Prijungimas, nustatymai, gedimai");
      const invite = page.locator(".trikdocs-chat-invite");
      await invite.waitFor({ state: "visible" });
      expect(await invite.textContent()).toContain("Klausimas apie prijungimą ar nustatymus?");
      expect(await invite.textContent()).toContain("DI asistentės");
      expect(await invite.locator("li").count()).toBe(3);
      ensureArtifactsDir();
      await page.screenshot({ path: path.join(ARTIFACT_DIR, "home-invite-lt.png"), fullPage: false });
      expect(requests).toEqual([]);  // nothing from Chatwoot before a click

      await page.click(LAUNCHER);
      await expect.poll(async () => ((await chatState(page)).chatwoot || { calls: [] }).calls.length).toBe(4);
      expect((await chatState(page)).chatwoot.calls).toEqual(
        ["run:https://chat.trikdis.com:token", "setLocale:lt", "attrs:/lt/:lt:launcher", "toggle:open"]);
      expect(await page.evaluate(() => window.chatwootSettings.welcomeTitle)).toBe("Sveiki, aš Joy, TRIKDIS DI asistentė");
      const events = await sentEvents(page);
      const names = events.map(([name, props]) => `${name}:${props.placement}`);
      expect(names).toEqual(expect.arrayContaining(["joy_cta_shown:launcher", "joy_cta_shown:home",
                                                    "joy_cta_click:launcher", "joy_widget_opened:launcher"]));
      const opened = events.find(([name]) => name === "joy_widget_opened")[1];
      expect(opened).toMatchObject({ placement: "launcher", chat_lang: "lt", device: "desktop" });
      expect(typeof opened.load_ms).toBe("number");
      expect(events.filter(([name]) => name === "joy_widget_opened").length).toBe(1);
      // The widget's own button takes over; the invitation stays and now just opens the chat.
      expect((await chatState(page)).launcher).toBe(false);
      await page.click(".trikdocs-chat-invite__button");
      await expect.poll(async () => (await chatState(page)).chatwoot.calls).toEqual(
        ["run:https://chat.trikdis.com:token", "setLocale:lt", "attrs:/lt/:lt:launcher", "toggle:open",
         "attrs:/lt/:lt:home", "toggle:open"]);
      // The widget was open already: a click, but no second open.
      const after = await sentEvents(page);
      expect(after.filter(([name]) => name === "joy_cta_click").length).toBe(2);
      expect(after.filter(([name]) => name === "joy_widget_opened").length).toBe(1);
    }, undefined, { record: true });
  });

  test("buttons under the G16 wiring chapter and LED section open the chat with that section; other products have none", async () => {
    await withPage(async ({ page }) => {
      await page.goto(`${BASE_URL}/en/alarm-communicators/cellular/g16/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(".trikdocs-chat-ask", { state: "attached" });
      const asks = await page.evaluate(() => [...document.querySelectorAll(".trikdocs-chat-ask")].map((button) => ({
        text: button.textContent,
        heading: button.previousElementSibling.tagName + " " + button.previousElementSibling.textContent.replace("¶", "").trim()
      })));
      expect(asks.map((a) => a.text)).toEqual(["Ask the AI assistant what the G16 LEDs show",
                                               "Ask the AI assistant about G16 wiring"]);
      expect(asks[0].heading).toMatch(/^H3 .*LED indication of operation$/);
      expect(asks[1].heading).toMatch(/^H2 .*Installation and wiring$/);
      const led = page.locator(".trikdocs-chat-ask").first();
      await led.scrollIntoViewIfNeeded();
      ensureArtifactsDir();
      await page.screenshot({ path: path.join(ARTIFACT_DIR, "section-ask-g16.png"), fullPage: false });
      await led.click();
      await expect.poll(async () => ((await chatState(page)).chatwoot || { calls: [] }).calls.length).toBe(4);
      expect(await led.textContent()).toBe("Ask the AI assistant what the G16 LEDs show");
      expect(await led.getAttribute("aria-busy")).toBe("false");
      const calls = (await chatState(page)).chatwoot.calls;
      expect(calls[2]).toMatch(/^attrs:\/en\/alarm-communicators\/cellular\/g16\/:en:section:.*LED indication of operation$/);
      expect(calls[3]).toBe("toggle:open");
      const click = (await sentEvents(page)).find(([name]) => name === "joy_cta_click")[1];
      expect(click).toMatchObject({ placement: "section", product: "G16", section: "led", chat_lang: "en" });
      expect((await sentEvents(page)).some(([name, props]) => name === "joy_cta_shown" && props.placement === "section")).toBe(true);

      // Once the chat is on the page, the other button tags its own section and opens it again.
      await page.locator(".trikdocs-chat-ask").nth(1).click();
      await expect.poll(async () => (await chatState(page)).chatwoot.calls.length).toBe(6);
      expect((await chatState(page)).chatwoot.calls[4]).toMatch(/:en:section:.*Installation and wiring$/);

      await page.goto(`${BASE_URL}/lt/control-panels/sp3/`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(".trikdocs-chat-ask", { state: "attached" });
      expect(await page.evaluate(() => [...document.querySelectorAll(".trikdocs-chat-ask")].map((b) => b.textContent)))
        .toEqual(["Klausti DI asistentės apie SP3 indikaciją", "Klausti DI asistentės apie SP3 prijungimą"]);

      await page.goto(`${BASE_URL}/en/alarm-communicators/cellular/gt/`, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => !!window.__TRIKDOCS_CHAT__);
      await page.waitForTimeout(500);
      expect(await page.$(".trikdocs-chat-ask")).toBeNull();
    }, undefined, { record: true });
  });

  test("a chat that fails to load tells the visitor where to write and gives the button back; a second click tries again", async () => {
    await withPage(async ({ page }) => {
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await page.click(LAUNCHER);
      await page.waitForSelector("#trikdocs-chat-failed", { state: "visible" });
      expect(await page.textContent("#trikdocs-chat-failed")).toContain("The chat didn't load.");
      expect(await page.getAttribute("#trikdocs-chat-failed a", "href")).toBe("mailto:support@trikdis.lt");
      expect(await page.getAttribute(LAUNCHER, "aria-busy")).toBe("false");
      expect(await page.textContent(LAUNCHER)).toContain("Wiring, settings, faults");
      const failed = (await sentEvents(page)).find(([name]) => name === "joy_widget_failed")[1];
      expect(failed).toMatchObject({ placement: "launcher", reason: "script-error" });

      await page.click(LAUNCHER);
      await expect.poll(async () => ((await chatState(page)).chatwoot || { calls: [] }).calls.length).toBe(4);
      expect(await page.$("#trikdocs-chat-failed")).toBeNull();
      expect((await chatState(page)).launcher).toBe(false);
    }, undefined, { record: true, sdk: "fail-once" });

    await withPage(async ({ page }) => {
      await page.goto(`${BASE_URL}/es/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await page.click(LAUNCHER);
      expect(await page.textContent(LAUNCHER)).toContain("Abriendo el chat…");
      await page.waitForSelector("#trikdocs-chat-failed", { state: "visible", timeout: 5000 });
      expect(await page.textContent("#trikdocs-chat-failed")).toContain("No se pudo cargar el chat.");
      const failed = (await sentEvents(page)).find(([name]) => name === "joy_widget_failed")[1];
      expect(failed).toMatchObject({ placement: "launcher", reason: "timeout", chat_lang: "es" });
    }, undefined, { record: true, sdk: "never-ready", chatTiming: { readyTimeoutMs: 1500 } });
  });

  test("on a phone the corner button keeps one line", async () => {
    await withPage(async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 740 });
      await page.goto(`${BASE_URL}/ru/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      const box = await page.locator(LAUNCHER).boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.height).toBeLessThanOrEqual(56);
      expect(await page.locator(".trikdocs-chat-launcher__sub").isHidden()).toBe(true);
      expect(await page.textContent(".trikdocs-chat-launcher__title")).toBe("Спросите ИИ-ассистента");
      ensureArtifactsDir();
      await page.screenshot({ path: path.join(ARTIFACT_DIR, "launcher-mobile-ru.png"), fullPage: false });
    });
  });
  // 2026-11-30: Andrius clicked the home invitation on the preview and saw nothing happen.
  test("the clicked button says the chat is opening, and a failure is told under it", async () => {
    await withPage(async ({ page }) => {
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      const button = page.locator(".trikdocs-chat-invite__button");
      await button.waitFor({ state: "visible" });
      await button.click();
      expect(await button.textContent()).toBe("Opening the chat…");
      expect(await button.getAttribute("aria-busy")).toBe("true");
      await page.waitForSelector("#trikdocs-chat-failed", { state: "visible", timeout: 5000 });
      const note = await page.evaluate(() => {
        const failed = document.getElementById("trikdocs-chat-failed");
        return { afterButton: failed.previousElementSibling.classList.contains("trikdocs-chat-invite__button"),
                 inline: failed.classList.contains("trikdocs-chat-failed--inline"),
                 corner: failed.classList.contains("trikdocs-chat-teaser"),
                 mail: failed.querySelector("a").getAttribute("href") };
      });
      expect(note).toEqual({ afterButton: true, inline: true, corner: false, mail: "mailto:support@trikdis.lt" });
      expect(await button.textContent()).toBe("Ask the AI assistant");
      expect(await button.getAttribute("aria-busy")).toBe("false");
      ensureArtifactsDir();
      await page.screenshot({ path: path.join(ARTIFACT_DIR, "home-invite-failed-en.png"), fullPage: false });
      const failed = (await sentEvents(page)).find(([name]) => name === "joy_widget_failed")[1];
      expect(failed).toMatchObject({ placement: "home", reason: "timeout" });

      // The note goes with a new try.
      await button.click();
      expect(await page.$("#trikdocs-chat-failed")).toBeNull();
      expect(await button.textContent()).toBe("Opening the chat…");

      await page.goto(`${BASE_URL}/lt/alarm-communicators/cellular/g16/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      const led = page.locator(".trikdocs-chat-ask").first();
      const wiring = page.locator(".trikdocs-chat-ask").nth(1);
      await led.waitFor({ state: "attached" });
      const wiringWords = await wiring.textContent();
      await wiring.scrollIntoViewIfNeeded();
      await wiring.click();
      const firstClick = Date.now();
      expect(await wiring.textContent()).toBe("Atidaromas pokalbis…");
      // Another button while it loads takes over, without a new wait.
      await page.waitForTimeout(900);
      await led.scrollIntoViewIfNeeded();
      const words = await led.textContent();
      await led.click();
      expect(await wiring.textContent()).toBe(wiringWords);
      expect(await led.textContent()).toBe("Atidaromas pokalbis…");
      await page.waitForSelector("#trikdocs-chat-failed", { state: "visible", timeout: 5000 });
      expect(Date.now() - firstClick).toBeLessThan(1500 + 600);  // 2400+ if the LED click restarted it
      expect(await page.evaluate(() =>
        document.getElementById("trikdocs-chat-failed").previousElementSibling.classList.contains("trikdocs-chat-ask")))
        .toBe(true);
      expect(await page.textContent("#trikdocs-chat-failed")).toContain("Pokalbio įkelti nepavyko.");
      expect(await led.textContent()).toBe(words);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, "section-ask-failed-lt.png"), fullPage: false });
      const clicks = (await sentEvents(page)).filter(([name]) => name === "joy_cta_click").map(([, props]) => props.section);
      expect(clicks.slice(-2)).toEqual(["wiring", "led"]);
      const sectionFailed = (await sentEvents(page)).filter(([name]) => name === "joy_widget_failed").slice(-1)[0][1];
      expect(sectionFailed).toMatchObject({ placement: "section", section: "led" });

      // Offline, the section buttons go, and the note under one goes with them.
      await page.context().setOffline(true);
      await expect.poll(async () => page.evaluate(() => !!document.getElementById("trikdocs-chat-failed"))).toBe(false);
      expect(await led.isHidden()).toBe(true);
      await page.context().setOffline(false);
    }, undefined, { record: true, sdk: "never-ready", chatTiming: { readyTimeoutMs: 1500 } });

    // Offline before the wait ends: the note doesn't go into the hidden invitation (to show up on
    // reconnect), it goes by the corner.
    await withPage(async ({ page }) => {
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      const button = page.locator(".trikdocs-chat-invite__button");
      await button.waitFor({ state: "visible" });
      await button.click();
      await page.context().setOffline(true);
      await page.waitForSelector("#trikdocs-chat-failed", { state: "attached", timeout: 5000 });
      expect(await page.evaluate(() => !!document.querySelector(".trikdocs-chat-invite #trikdocs-chat-failed"))).toBe(false);
      await page.context().setOffline(false);
      await page.locator(".trikdocs-chat-invite").waitFor({ state: "visible" });
      expect(await page.evaluate(() => !!document.querySelector(".trikdocs-chat-invite #trikdocs-chat-failed"))).toBe(false);
    }, undefined, { record: true, sdk: "never-ready", chatTiming: { readyTimeoutMs: 1500 } });
  });

  test("a second click doesn't restart a chat that is still loading; it opens once it has", async () => {
    const frameRequests = (requests) => requests.filter((url) => url === STUB_FRAME_URL).length;
    await withPage(async ({ page, requests }) => {
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await page.click(LAUNCHER);
      await page.waitForSelector("#trikdocs-chat-failed", { state: "visible", timeout: 5000 });
      expect(await page.evaluate(() => window.__CHATWOOT_STUB__.frameLoads)).toBeUndefined();  // still on its way
      await page.click(LAUNCHER);
      await expect.poll(async () => (await chatState(page)).chatwoot.calls.slice(-1)[0], { timeout: 8000 })
        .toBe("toggle:open");
      expect(frameRequests(requests)).toBe(1);
      expect(await page.evaluate(() => window.__CHATWOOT_STUB__.frameLoads)).toBe(1);
      expect((await chatState(page)).launcher).toBe(false);
      expect(await page.$("#trikdocs-chat-failed")).toBeNull();
    }, undefined, { record: true, sdk: "slow-frame", chatTiming: { readyTimeoutMs: 2000 } });

    // A chat that comes after the note, without a second click: it takes over, closed.
    await withPage(async ({ page }) => {
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      const button = page.locator(".trikdocs-chat-invite__button");
      await button.waitFor({ state: "visible" });
      await button.click();
      await page.waitForSelector("#trikdocs-chat-failed", { state: "visible", timeout: 5000 });
      await expect.poll(async () => (await chatState(page)).chat.widgetReady, { timeout: 8000 }).toBe(true);
      expect(await page.$("#trikdocs-chat-failed")).toBeNull();
      expect((await chatState(page)).launcher).toBe(false);
      expect((await chatState(page)).chatwoot.calls).not.toContain("toggle:open");
      expect(await button.textContent()).toBe("Ask the AI assistant");
    }, undefined, { record: true, sdk: "slow-frame", chatTiming: { readyTimeoutMs: 2000 } });

    // A frame that never finishes is left alone; every try still ends in the note.
    await withPage(async ({ page, requests }) => {
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      for (let i = 0; i < 3; i += 1) {
        await page.click(LAUNCHER);
        await page.waitForSelector("#trikdocs-chat-failed", { state: "visible", timeout: 5000 });
      }
      expect(frameRequests(requests)).toBe(1);
      expect(await page.getAttribute(LAUNCHER, "aria-busy")).toBe("false");
    }, undefined, { record: true, sdk: "hung-frame", chatTiming: { readyTimeoutMs: 1000 } });
  });

  // Codex review 2026-11-29: the transitions.
  test("a retry after a timeout works, also when the script's error comes after the timeout", async () => {
    await withPage(async ({ page }) => {
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await page.click(LAUNCHER);
      await page.waitForSelector("#trikdocs-chat-failed", { state: "visible", timeout: 5000 });
      await page.waitForTimeout(2500);  // the script's own error arrives late
      await page.click(LAUNCHER);
      await expect.poll(async () => ((await chatState(page)).chatwoot || { calls: [] }).calls.length).toBe(4);
      expect((await chatState(page)).launcher).toBe(false);
      const failed = (await sentEvents(page)).filter(([name]) => name === "joy_widget_failed");
      expect(failed.map(([, props]) => props.reason)).toEqual(["timeout"]);
    }, undefined, { record: true, sdk: "slow-fail-once", chatTiming: { readyTimeoutMs: 1000 } });

    await withPage(async ({ page }) => {
      // The SDK ran but its frame never answered; a second click waits for it again, and opens
      // once it does.
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await page.click(LAUNCHER);
      await page.waitForSelector("#trikdocs-chat-failed", { state: "visible", timeout: 5000 });
      expect(await page.evaluate(() => window.__CHATWOOT_STUB__.frameLoads)).toBe(1);
      await page.click(LAUNCHER);  // reloads the frame, which then answers
      await expect.poll(async () => (await chatState(page)).chatwoot.calls.slice(-1)[0]).toBe("toggle:open");
      expect(await page.evaluate(() => window.__CHATWOOT_STUB__.frameLoads)).toBe(2);
      expect(await page.evaluate(() => document.querySelectorAll("#trikdocs-chatwoot-sdk").length)).toBe(1);
      expect((await chatState(page)).launcher).toBe(false);
      expect((await sentEvents(page)).filter(([name]) => name === "joy_widget_opened").length).toBe(1);
    }, undefined, { record: true, sdk: "ready-on-reload", chatTiming: { readyTimeoutMs: 1000 } });
  });

  // A real instant navigation, not a stand-in for document$: Material swaps the page's content and
  // runs the scripts in it again as new ones without their attributes, so a settings block inside the
  // content loses its id. Until 2026-12-04 the chat's settings sat there, and after the first click
  // inside the site the corner button, the home invitation and the section buttons were gone.
  test("a click inside the site keeps the corner button, the home invitation and the section buttons", async () => {
    await withPage(async ({ page }) => {
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      // Instant navigation follows only the sitemap's addresses, and Material takes their protocol and
      // host from the page but keeps their port (none), so on the test server's port it never starts
      // and every other test here gets full page loads. This one gets a sitemap with the port in it.
      let sitemaps = 0;
      await page.route(`${BASE_URL}/sitemap.xml`, async (route) => {
        // fetched from Node, which doesn't know the browser's host mapping
        const response = await route.fetch({ url: route.request().url().replace("//docs.trikdis.com", "//127.0.0.1") });
        const body = (await response.text()).split("https://docs.trikdis.com/").join(`${BASE_URL}/`);
        sitemaps += 1;
        await route.fulfill({ response, body });
      });
      // No answer to the consent banner: answering reloads the page. The clicks below are scripted.
      await page.goto(`${BASE_URL}/en/alarm-communicators/cellular/g16/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      await page.waitForLoadState("networkidle");
      expect(sitemaps).toBe(1);
      await page.evaluate(() => { window.__sameDocument = true; });

      // the header logo to the home page
      await page.evaluate(() => document.querySelector("a.md-header__button.md-logo").click());
      // the address changes at the click; the home page's content (its invitation slot) comes after
      await page.waitForURL(`${BASE_URL}/en/`);
      await page.locator(".trikdocs-chat-invite").waitFor({ state: "attached" });
      await expect.poll(async () => (await chatState(page)).chat.reason, { timeout: 5000 }).toBe("launcher");
      await page.locator(".trikdocs-chat-invite").waitFor({ state: "visible" });
      await page.waitForSelector(LAUNCHER, { state: "visible" });

      // the menu back to a manual
      await page.evaluate(() => document.querySelector('.md-nav a[href$="alarm-communicators/cellular/g16/"]').click());
      await page.waitForURL(`${BASE_URL}/en/alarm-communicators/cellular/g16/`);
      await page.locator(".trikdocs-chat-invite").waitFor({ state: "detached" });
      await expect.poll(async () => (await chatState(page)).chat.reason, { timeout: 5000 }).toBe("launcher");
      await page.locator(".trikdocs-chat-ask").first().waitFor({ state: "visible" });
      await page.waitForSelector(LAUNCHER, { state: "visible" });

      // both were instant navigations (a full load would pass without the fix), and nothing failed
      expect(await page.evaluate(() => window.__sameDocument)).toBe(true);
      expect(errors).toEqual([]);
    });
  });

  test("a section doesn't outlive its page and a language switch relabels the button", async () => {
    await withPage(async ({ page }) => {
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await answerConsent(page);
      await page.waitForSelector(LAUNCHER, { state: "visible" });
      // instant navigation to the Lithuanian home page (Material's document$)
      await page.evaluate(() => { history.pushState(null, "", "/lt/"); window.document$.next(document); });
      await expect.poll(async () => page.textContent(LAUNCHER)).toContain("Klauskite DI asistentės");

      await page.goto(`${BASE_URL}/en/alarm-communicators/cellular/g16/`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(".trikdocs-chat-ask", { state: "attached" });
      await page.locator(".trikdocs-chat-ask").first().click();
      await expect.poll(async () => ((await chatState(page)).chatwoot || { calls: [] }).calls.length).toBe(4);
      await page.evaluate(() => {
        history.pushState(null, "", "/en/alarm-communicators/fire-panels/g17f/");
        window.document$.next(document);
      });
      await expect.poll(async () => (await chatState(page)).chatwoot.attrs.slice(-1)[0]).toEqual(
        { docs_page: "/en/alarm-communicators/fire-panels/g17f/", docs_lang: "en", docs_placement: "", docs_section: "" });
      // Chatwoot's own button says who answers.
      expect(await page.getAttribute("#chatwoot-stub-bubble", "title")).toBe("Ask Joy, TRIKDIS AI assistant");
    }, undefined, { record: true });
  });

  test("a returning visitor: the attributes go again after ready; Chatwoot's button and its own opening are told apart", async () => {
    await withPage(async ({ page, context }) => {
      await context.addInitScript(() => localStorage.setItem("trikdocs-chat-engaged", "1"));
      await page.goto(`${BASE_URL}/en/?chat_preview=1`, { waitUntil: "domcontentloaded" });
      await expect.poll(async () => ((await chatState(page)).chatwoot || { calls: [] }).calls.length).toBe(3);
      // Sent again once the widget knows the returning visitor's conversation.
      await expect.poll(async () => (await chatState(page)).chatwoot.attrs.length).toBe(2);
      // the visitor clicks Chatwoot's button (the unanswered cookie banner covers the corner here)
      await page.evaluate(() => document.getElementById("chatwoot-stub-bubble").click());
      await page.evaluate(() => window.$chatwoot.toggle("close"));
      await page.evaluate(() => window.$chatwoot.toggle("open"));  // Chatwoot opens by itself (an unread reply)
      await expect.poll(async () => (await sentEvents(page))
        .filter(([name]) => name === "joy_widget_opened").map(([, props]) => props.placement))
        .toEqual(["bubble", "auto"]);
    }, undefined, { record: true, chatTiming: { retagMs: 300 } });
  });
});
