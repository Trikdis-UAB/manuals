// Support chat, loaded on demand: our own Chatwoot at chat.trikdis.com, where Joy
// (TRIKDIS's AI assistant) answers. respond.io, used before it, lapsed on 2026-10-05.
//
// Nothing from Chatwoot loads until a visitor clicks one of our chat buttons. The
// widget writes a visitor id into storage as soon as it loads, so loading it on
// every page view would need cookie consent; loading it on request does not.
// After a visitor has opened the chat once, later page loads bring the widget
// back automatically so their conversation stays reachable.
//
// The ways in (2026-11-29, after 0-4 chats a week from ~790 visits; Andrius, Codex Sol and Astra):
// - the corner button, labelled with what to ask about, not only Joy's face;
// - on the home page, an invitation with three real example questions (an empty slot that
//   generate_homepage.py puts on the en/lt/es/ru home pages);
// - on the FLEXi SP3, G16 and G17F pages, a button under the wiring chapter and the LED section;
// - the teaser, which invites only when the page suggests the visitor would welcome help.
// Each says before the click that Joy is an AI (EU AI Act Art. 50).
//
// Every step is counted in the cookieless analytics, with where it started (placement), the
// language and the device class, never what anyone typed: joy_cta_shown, joy_cta_click,
// joy_widget_opened or joy_widget_failed, joy_chat_started (the visitor's first message).
//
// Config comes from the JSON block that mkdocs_hooks.py injects into each page.
(function () {
  var CONFIG_ID = "trikdocs-chat-config";
  var PREVIEW_SESSION_KEY = "trikdocs-chat-preview-enabled";
  var ENGAGED_KEY = "trikdocs-chat-engaged";
  var LAUNCHER_ID = "trikdocs-chat-launcher";
  var CHATWOOT_SCRIPT_ID = "trikdocs-chatwoot-sdk";
  var TEASER_ID = "trikdocs-chat-teaser";
  var FAILED_ID = "trikdocs-chat-failed";
  var INVITE_SELECTOR = ".trikdocs-chat-invite[data-chat-placement]";
  var ASK_CLASS = "trikdocs-chat-ask";
  var TEASER_DISMISSED_KEY = "trikdocs-chat-teaser-dismissed";
  var TEASER_SHOWN_KEY = "trikdocs-chat-teaser-shown";
  var TEASER_PDF_KEY = "trikdocs-chat-pdf-downloaded";
  var SUPPORT_EMAIL = "support@trikdis.lt";
  // A chat that hasn't announced itself ready by then didn't load: the visitor is told and
  // gets the button back. Tests shorten it with window.__trikdocsChatTiming = { readyTimeoutMs }.
  // 12 s, not 20 (2026-11-30: Andrius clicked on the preview and saw "nothing happen"); a chat
  // that comes later still takes over, and a second click doesn't restart one still loading.
  var READY_TIMEOUT_MS = 12000;
  // Right at "ready" the widget may not yet know a returning visitor's conversation, and then it
  // keeps the page attributes for a new one and never sends them (Chatwoot v4.18 widget,
  // setCustomAttributes): they are sent again this long after "ready", and when the visitor opens
  // the chat later. Tests turn it off with window.__trikdocsChatTiming = { retagMs: -1 }.
  var RETAG_MS = 2500;
  // The teaser invites only when the page suggests the visitor would welcome help (Andrius and
  // Codex, 2026-10-28: time on a page alone says nothing; half the visits to a manual last 40 s+):
  // - a settled search with no results, or two different settled searches within 2 min without
  //   opening a result;
  // - or, after 2 min of reading, coming back twice to the same wiring or LED/fault section after
  //   15 s+ elsewhere.
  // Only on a product's pages, once a visit, never after that product's PDF was downloaded in this
  // visit, and only 5 s after the search, cookie or picture overlay closed. The text is about the
  // page ("Questions about GET wiring?"), never about what the visitor did.
  // Tests shorten the timings with window.__trikdocsTeaserTiming = { dwellMs, returnGapMs, quietMs }.
  var TEASER_DWELL_MS = 120000;
  var TEASER_RETURN_GAP_MS = 15000;
  var TEASER_QUIET_MS = 5000;
  var TEASER_SEARCH_WINDOW_MS = 120000;
  // The product a page is about, from its path.
  var PRODUCT_NAMES = {
    "g16": "G16", "g16t": "G16T", "get": "GET", "gt": "GT", "gt-plus": "GT+", "e16": "E16",
    "e16t": "E16T", "t16": "T16", "firecom": "FIRECOM", "g17f": "G17F", "cg17": "CG17",
    "sp3": "SP3", "io-8": "iO-8", "io-lora": "iO-LORA", "io8-lora": "iO8-LoRa",
    "pb-lora": "PB-LoRa", "rf-lora": "RF-LoRa", "rf-s8": "RF-S8", "gator": "GATOR",
    "gator-io4r": "GATOR", "gator-wifi": "GATOR WiFi", "flexi-sk-lcd": "SK-LCD TouchPad",
    "flexi-sk-led": "SK-LED TouchPad", "sk-lcd-button": "SK-LCD", "sk-lcd-touchpad": "SK-LCD TouchPad",
    "sk-led-button": "SK-LED", "sk-led-touchpad": "SK-LED TouchPad", "rl14": "RL14",
    "ipcom": "IPcom", "rt2": "RT2", "rth2": "RTH2", "r11": "R11", "rfh11": "RFH11", "rr-ip12": "R-IP12"
  };
  // Sections worth coming back to: wiring, and LED indication or faults.
  var WIRING_RE = /wiring|connect|schematic|terminal|prijung|jungim|schem|gnybt|conexi|esquema|подключ|схем/i;
  var TROUBLE_RE = /\bLED|indicat|trouble|fault|troubleshoot|indikac|gedim|šviesos|indicaci|fallo|averí|индикац|неисправ/i;
  // The pages with a button under their wiring chapter (the first chapter whose title matches) and
  // their LED section (the first section whose title matches): the most read sections of the most
  // read manuals. The titles, en/lt/es/ru: "Installation and wiring", "Sistemos įrengimas",
  // "Instalación y cableado", "Установка и схемы соединений"; "LED indication of operation",
  // "Šviesinė veikimo indikacija", "LED indicador de operación", "Световая индикация".
  var ASK_PRODUCTS = { "sp3": true, "g16": true, "g17f": true };
  var ASK_WIRING_RE = /installation|wiring|įrengim|sujungim|instalaci|cablead|установк|соединен/i;
  var ASK_LED_RE = /\bLED\b|indikac|indicaci|индикац/i;
  // Joy's face, next to this script: /javascripts/ -> /images/.
  var SCRIPT_SRC = (document.currentScript && document.currentScript.src) || "";
  // Every way in leads with what to ask about and says Joy is an AI assistant before the click;
  // Joy introduces herself in the chat's own first screen (welcome*). The example questions are
  // real support questions the manuals answer (checked against Joy's answers, 2026-11-29).
  // available: the chat's first screen also shows Chatwoot's own reply time ("typically replies in
  // a few minutes"); nothing here promises seconds.
  var LABELS = {
    en: { launcher: "Ask Joy, TRIKDIS AI assistant", close: "Close",
          launcherTitle: "Ask our AI assistant", launcherSub: "Wiring, settings, faults",
          loading: "Opening the chat…",
          failed: "The chat didn't load. Please try again, or email us at {email}.",
          welcomeTitle: "Hi, I'm Joy, the TRIKDIS AI assistant",
          welcomeDescription: "I answer questions about wiring, settings and faults of TRIKDIS devices, " +
            "using the manuals. When a question needs an engineer, I pass the chat on. " +
            "Tip: give the model and what you see, e.g. \"G16 TROUBLE LED blinks red 6 times\".",
          available: "The AI assistant answers around the clock. Engineers: weekdays 8:00–17:00 Lithuanian time.",
          inviteTitle: "Questions about wiring or settings?",
          inviteText: "Ask Joy, the TRIKDIS AI assistant. She answers from these manuals and passes the chat " +
            "to an engineer when needed.",
          inviteLead: "For example:",
          inviteExamples: ["The G16 TROUBLE LED blinks red 6 times. What does it mean?",
                           "How do I connect a G16 to a Paradox panel?",
                           "How do I add a FLEXi SP3 to the Protegus app?"],
          inviteButton: "Ask the AI assistant",
          askWiring: "Ask the AI assistant about {p} wiring",
          askLed: "Ask the AI assistant what the {p} LEDs show",
          wiring: "Questions about {p} wiring? Ask Joy, our AI assistant.",
          trouble: "Questions about the {p}'s indications or faults? Ask Joy, our AI assistant.",
          product: "Questions about the {p}? Ask Joy, our AI assistant." },
    lt: { launcher: "Klauskite Joy, TRIKDIS DI asistentės", close: "Uždaryti",
          launcherTitle: "Klauskite DI asistentės", launcherSub: "Prijungimas, nustatymai, gedimai",
          loading: "Atidaromas pokalbis…",
          failed: "Pokalbio įkelti nepavyko. Bandykite dar kartą arba parašykite {email}.",
          welcomeTitle: "Sveiki, aš Joy, TRIKDIS DI asistentė",
          welcomeDescription: "Atsakau į klausimus apie TRIKDIS įrenginių prijungimą, nustatymus ir gedimus " +
            "pagal instrukcijas. Jei reikia, pokalbį perduodu inžinieriui. " +
            "Patarimas: nurodykite modelį ir ką matote, pvz., „G16 TROUBLE mirksi raudonai 6 kartus“.",
          available: "DI asistentė atsako visą parą. Inžinieriai – darbo dienomis 8–17 val. (Lietuvos laiku).",
          inviteTitle: "Klausimas apie prijungimą ar nustatymus?",
          inviteText: "Klauskite Joy, TRIKDIS DI asistentės. Ji atsako pagal šias instrukcijas, o jei reikia, " +
            "pokalbį perduoda inžinieriui.",
          inviteLead: "Pavyzdžiui:",
          inviteExamples: ["G16 TROUBLE indikatorius mirksi raudonai 6 kartus. Ką tai reiškia?",
                           "Kaip prijungti G16 prie Paradox centralės?",
                           "Kaip Protegus programėlėje pridėti FLEXi SP3?"],
          inviteButton: "Klausti DI asistentės",
          askWiring: "Klausti DI asistentės apie {p} prijungimą",
          askLed: "Klausti DI asistentės apie {p} indikaciją",
          wiring: "Klausimų apie {p} prijungimą? Klauskite Joy, mūsų DI asistentės.",
          trouble: "Klausimų apie {p} indikaciją ar gedimus? Klauskite Joy, mūsų DI asistentės.",
          product: "Klausimų apie {p}? Klauskite Joy, mūsų DI asistentės." },
    es: { launcher: "Pregunta a Joy, la asistente de IA de TRIKDIS", close: "Cerrar",
          launcherTitle: "Pregunta a la asistente de IA", launcherSub: "Conexión, configuración, fallos",
          loading: "Abriendo el chat…",
          failed: "No se pudo cargar el chat. Inténtalo de nuevo o escríbenos a {email}.",
          welcomeTitle: "Hola, soy Joy, la asistente de IA de TRIKDIS",
          welcomeDescription: "Respondo preguntas sobre la conexión, la configuración y los fallos de los equipos " +
            "TRIKDIS, según los manuales. Si hace falta un ingeniero, le transfiero la conversación. " +
            "Consejo: indica el modelo y lo que ves, p. ej. «el LED TROUBLE del G16 parpadea en rojo 6 veces».",
          available: "La asistente de IA responde las 24 horas. Ingenieros: días laborables de 8:00 a 17:00 " +
            "(hora de Lituania).",
          inviteTitle: "¿Preguntas sobre la conexión o la configuración?",
          inviteText: "Pregunta a Joy, la asistente de IA de TRIKDIS. Responde según estos manuales y, si hace " +
            "falta, transfiere la conversación a un ingeniero.",
          inviteLead: "Por ejemplo:",
          inviteExamples: ["El LED TROUBLE del G16 parpadea en rojo 6 veces. ¿Qué significa?",
                           "¿Cómo conecto un G16 a un panel Paradox?",
                           "¿Cómo añado un FLEXi SP3 a la app Protegus?"],
          inviteButton: "Preguntar a la asistente de IA",
          askWiring: "Preguntar a la asistente de IA sobre la conexión del {p}",
          askLed: "Preguntar a la asistente de IA qué indican los LED del {p}",
          wiring: "¿Preguntas sobre la conexión del {p}? Pregunta a Joy, nuestra asistente de IA.",
          trouble: "¿Preguntas sobre las indicaciones o fallos del {p}? Pregunta a Joy, nuestra asistente de IA.",
          product: "¿Preguntas sobre el {p}? Pregunta a Joy, nuestra asistente de IA." },
    ru: { launcher: "Спросите Joy, ИИ-ассистента TRIKDIS", close: "Закрыть",
          launcherTitle: "Спросите ИИ-ассистента", launcherSub: "Подключение, настройки, неисправности",
          loading: "Открываем чат…",
          failed: "Не удалось загрузить чат. Попробуйте ещё раз или напишите нам: {email}.",
          welcomeTitle: "Здравствуйте, я Joy, ИИ-ассистент TRIKDIS",
          welcomeDescription: "Отвечаю на вопросы о подключении, настройке и неисправностях оборудования TRIKDIS " +
            "по инструкциям. Если нужен инженер, передаю ему чат. " +
            "Совет: укажите модель и что вы видите, например «G16: индикатор TROUBLE мигает красным 6 раз».",
          available: "ИИ-ассистент отвечает круглосуточно. Инженеры на связи по рабочим дням с 8:00 до 17:00 по литовскому времени.",
          inviteTitle: "Вопросы о подключении или настройке?",
          inviteText: "Спросите Joy, ИИ-ассистента TRIKDIS. Она отвечает по этим инструкциям и при необходимости " +
            "передаёт чат инженеру.",
          inviteLead: "Например:",
          inviteExamples: ["Индикатор TROUBLE на G16 мигает красным 6 раз. Что это значит?",
                           "Как подключить G16 к панели Paradox?",
                           "Как добавить FLEXi SP3 в приложение Protegus?"],
          inviteButton: "Спросить ИИ-ассистента",
          askWiring: "Спросить ИИ-ассистента о подключении {p}",
          askLed: "Спросить ИИ-ассистента об индикации {p}",
          wiring: "Вопросы о подключении {p}? Спросите Joy, нашего ИИ-ассистента.",
          trouble: "Вопросы об индикации или неисправностях {p}? Спросите Joy, нашего ИИ-ассистента.",
          product: "Вопросы о {p}? Спросите Joy, нашего ИИ-ассистента." }
  };
  var DEFAULT_PREVIEW_QUERY = "chat_preview";

  var state = window.__TRIKDOCS_CHAT__ || {
    hostMatched: false,
    online: navigator.onLine !== false,
    permitted: false,
    previewEnabled: false,
    scriptRequested: false,
    openRequested: false,
    subscribed: false
  };
  window.__TRIKDOCS_CHAT__ = state;
  // Page elements stay out of state, which tests read as JSON: the button under the home
  // invitation or a section that asked for the chat (null for the corner button), and the
  // Chatwoot frame whose loading is followed.
  var clickedButton = null;
  var watchedFrame = null;

  function storageGet(storage, key) {
    try {
      return window[storage].getItem(key);
    } catch (error) {
      return null;
    }
  }

  function storageSet(storage, key, value) {
    try {
      window[storage].setItem(key, value);
    } catch (error) {
      return null;
    }
    return value;
  }

  function storageRemove(storage, key) {
    try {
      window[storage].removeItem(key);
    } catch (error) {
      return null;
    }
    return null;
  }

  function readConfig() {
    var node = document.getElementById(CONFIG_ID);
    if (!node || !node.textContent) {
      return null;
    }

    try {
      var parsed = JSON.parse(node.textContent);
      var chatwoot = parsed.chatwoot || {};
      return {
        enabled: parsed.enabled === true,
        chatwoot: { baseUrl: chatwoot.baseUrl || "", websiteToken: chatwoot.websiteToken || "" },
        hosts: Array.isArray(parsed.hosts) ? parsed.hosts : [],
        previewOnly: parsed.previewOnly !== false,
        previewQuery: parsed.previewQuery || DEFAULT_PREVIEW_QUERY
      };
    } catch (error) {
      state.error = "invalid-config";
      return null;
    }
  }

  // ?chat_preview=1 turns the preview gate on for this browser tab (so does the
  // older ?chat_preview=chatwoot), ?chat_preview=0 turns it off. The parameter is
  // removed from the address bar.
  function updatePreviewState(queryName) {
    var url;
    var requested = null;

    try {
      url = new URL(window.location.href);
      requested = url.searchParams.get(queryName);
    } catch (error) {
      url = null;
    }

    if (requested === "1" || requested === "chatwoot") {
      storageSet("sessionStorage", PREVIEW_SESSION_KEY, "1");
    } else if (requested === "0") {
      storageRemove("sessionStorage", PREVIEW_SESSION_KEY);
    }

    if (url && requested !== null) {
      url.searchParams.delete(queryName);
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }

    state.previewEnabled = storageGet("sessionStorage", PREVIEW_SESSION_KEY) === "1";
    return state.previewEnabled;
  }

  // The page language, from the site's /en/, /lt/, /es/, /ru/ paths: the widget's
  // own texts follow it.
  function pageLocale() {
    var match = window.location.pathname.match(/^\/(en|lt|es|ru)(\/|$)/);
    return match ? match[1] : "en";
  }

  function labels() {
    return LABELS[pageLocale()] || LABELS.en;
  }

  function cookieless(name, props) {
    if (window.trikdocsAnalytics && typeof window.trikdocsAnalytics.cookieless === "function") {
      window.trikdocsAnalytics.cookieless(name, props);
    }
  }

  // A phone or a bigger screen: the layouts differ (the corner button's second line, the
  // keyboard over the chat), so the steps are worth comparing by it. Nothing finer.
  function deviceClass() {
    return window.innerWidth < 768 ? "mobile" : "desktop";
  }

  // What every step of the path carries: where it started, the page's product and the section
  // (for the buttons under a section), the language and the device class.
  function stepProps(placement, extra) {
    var props = { placement: placement, chat_lang: pageLocale(), device: deviceClass() };
    var product = (extra && extra.product) || pageProduct();
    if (product) {
      props.product = product;
    }
    if (extra && extra.section) {
      props.section = extra.section;
    }
    return props;
  }

  function step(name, placement, extra, more) {
    cookieless(name, Object.assign(stepProps(placement, extra), more || {}));
  }

  // Chatwoot: its SDK script, then chatwootSDK.run(). It announces "chatwoot:ready"
  // on window; a requested open waits for that.
  function loadWidget(config) {
    var chatwoot = config.chatwoot;
    if (state.scriptRequested || document.getElementById(CHATWOOT_SCRIPT_ID)) {
      state.scriptRequested = true;
      return;
    }
    if (!state.readyListenerBound) {
      state.readyListenerBound = true;
      window.addEventListener("chatwoot:ready", widgetReady);
      window.addEventListener("chatwoot:on-message", countChatStart);
      window.addEventListener("chatwoot:opened", widgetOpened);
      // navigation.instant: pages change without reloading this script.
      if (window.document$ && typeof window.document$.subscribe === "function") {
        window.document$.subscribe(function () {
          if (state.widgetReady) {
            followPage();
          }
        });
      }
    }
    var text = labels();
    window.chatwootSettings = {
      position: "right",
      type: "standard",
      locale: pageLocale(),
      darkMode: "auto",
      // A button in the chat header that opens the chat in a window of its own.
      showPopoutButton: true,
      // The first screen in the page's language (2026-11-29: it mixed the inbox's English
      // tagline, "answers in seconds", with Chatwoot's Lithuanian "replies in a few minutes").
      welcomeTitle: text.welcomeTitle,
      welcomeDescription: text.welcomeDescription,
      availableMessage: text.available,
      unavailableMessage: text.available
    };
    var base = chatwoot.baseUrl.replace(/\/+$/, "");
    var script = document.createElement("script");
    script.id = CHATWOOT_SCRIPT_ID;
    script.src = base + "/packs/js/sdk.js";
    script.async = true;
    // A retry replaces a script that never ran; a late answer from the old one is ignored.
    var current = function () {
      return document.getElementById(CHATWOOT_SCRIPT_ID) === script;
    };
    script.onload = function () {
      if (!current()) {
        return;
      }
      state.scriptLoaded = true;
      if (window.chatwootSDK && typeof window.chatwootSDK.run === "function") {
        window.chatwootSDK.run({ websiteToken: chatwoot.websiteToken, baseUrl: base });
        watchFrame();
      } else {
        widgetFailed("sdk-missing");
      }
    };
    script.onerror = function () {
      if (current()) {
        widgetFailed("script-error");
      }
    };
    document.head.appendChild(script);
    state.scriptRequested = true;
    armReadyTimeout();
  }

  // run() draws Chatwoot's frame at once (IFrameHelper.createFrame, v4.18). Whether it has loaded
  // tells a frame that answered nothing (worth reloading) from one still on its way (left alone).
  function watchFrame() {
    var frame = document.getElementById("chatwoot_live_chat_widget");
    if (!frame || frame === watchedFrame) {
      return;
    }
    watchedFrame = frame;
    state.frameLoaded = false;
    state.frameWaits = 0;
    state.frameSince = Date.now();
    frame.addEventListener("load", function () {
      state.frameLoaded = true;
    });
  }

  function chatTiming(name, fallback) {
    var timing = window.__trikdocsChatTiming || {};
    return typeof timing[name] === "number" ? timing[name] : fallback;
  }

  function armReadyTimeout() {
    window.clearTimeout(state.readyTimer);
    if (state.widgetReady) {
      return;
    }
    var ms = chatTiming("readyTimeoutMs", READY_TIMEOUT_MS);
    state.readyTimer = window.setTimeout(function () {
      widgetFailed("timeout");
    }, ms);
  }

  function widgetReady() {
    state.widgetReady = true;
    state.failed = false;
    window.clearTimeout(state.readyTimer);
    if (window.$chatwoot && typeof window.$chatwoot.setLocale === "function") {
      window.$chatwoot.setLocale(pageLocale());
    }
    state.widgetLocale = pageLocale();
    tagConversation();
    labelBubble();
    openChatwootIfRequested();
    var retagMs = chatTiming("retagMs", RETAG_MS);
    if (retagMs >= 0) {
      window.setTimeout(function () {
        tagConversation(true);
      }, retagMs);
    }
    // Chatwoot's own button (Joy's face, base.user.v2.css) takes over the corner.
    setLoading(false);
    removeLauncher();
    removeFailedNote();
  }

  // Chatwoot's own button says "Open chat window"; it says who answers, as ours did.
  function labelBubble() {
    var bubbles = document.querySelectorAll(".woot-widget-bubble:not(.woot--close)");
    for (var i = 0; i < bubbles.length; i += 1) {
      bubbles[i].title = labels().launcher;
      bubbles[i].setAttribute("aria-label", labels().launcher);
    }
  }

  // A new page with the widget on it (instant navigation): its language and page.
  function followPage() {
    var locale = pageLocale();
    if (state.widgetLocale !== locale && window.$chatwoot && typeof window.$chatwoot.setLocale === "function") {
      window.$chatwoot.setLocale(locale);
    }
    state.widgetLocale = locale;
    tagConversation();
    labelBubble();
  }

  // The widget opened, whoever did it: one of our buttons (the placement waiting in state.opening),
  // Chatwoot's own button ("bubble"), or Chatwoot by itself, e.g. to show an unread reply ("auto").
  // Its own event, so an open of an open widget isn't counted. The chat's start is credited to
  // what opened it (state.openedPlacement), not to a button clicked while it was already open.
  function widgetOpened() {
    var opening = state.opening && Date.now() - state.opening.at < 60000 ? state.opening : null;
    state.opening = null;
    state.opened = true;
    state.openedPlacement = opening ? opening.placement : "auto";
    step("joy_widget_opened", state.openedPlacement, opening || null,
         opening ? { load_ms: Math.max(0, Date.now() - opening.at) } : {});
    if (chatTiming("retagMs", RETAG_MS) >= 0) {
      // The visitor is about to write: by now the widget almost always knows a returning
      // visitor's conversation (it learns it within a moment of "ready").
      tagConversation(true);
    }
  }

  // A click on Chatwoot's own button (it lives in this page, outside its frame).
  document.addEventListener("click", function (event) {
    var bubble = event.target && event.target.closest ? event.target.closest(".woot-widget-bubble") : null;
    if (bubble && !bubble.classList.contains("woot--close") && window.$chatwoot && !window.$chatwoot.isOpen) {
      state.opening = { placement: "bubble", product: pageProduct(), section: null, at: Date.now() };
    }
  }, true);

  // The chat didn't come: the script failed, or it ran but the widget never said it was ready
  // (Chatwoot lets only docs.trikdis.com frame it, so a preview build ends here too). The visitor
  // gets the corner button back, and after a click a line saying what to do instead.
  function widgetFailed(reason) {
    if (state.widgetReady || state.failed) {
      return;
    }
    window.clearTimeout(state.readyTimer);
    state.failed = true;
    var requested = state.openRequested;
    state.openRequested = false;
    state.opening = null;
    step("joy_widget_failed", state.openedVia || (state.restored ? "restored" : "launcher"),
         state.openContext, { reason: reason });
    if (state.config && state.permitted && state.online) {
      renderLauncher(state.config);
    }
    setLoading(false);
    if (requested) {
      showFailedNote();
    }
  }

  // What a chat tells us about where it came from (2026-10-12):
  // - In Chatwoot, each chat carries the manual page and language the visitor is on
  //   (conversation attributes docs_page and docs_lang), and, when it was opened from a button
  //   under a section, that section's title (docs_section) and the button (docs_placement), so
  //   Joy knows which device and section the question is about. That is support context, not
  //   tracking, so it needs no cookie consent. Before the first message the widget holds
  //   them and sends them with it.
  // - In Google Analytics, a chat's start is an event, joy_chat_started, with the chat's
  //   number (chat_id, as Chatwoot shows it) and language. GA adds country, device and how
  //   the visitor arrived, so a chat can be matched to its visit. Only with the visitor's
  //   analytics consent: the theme creates window.dataLayer only after that.
  var CHAT_COUNTED_KEY = "trikdocs-chat-counted";

  function tagConversation(force) {
    if (!window.$chatwoot || typeof window.$chatwoot.setConversationCustomAttributes !== "function") {
      return;
    }
    var page = window.location.pathname;
    if (state.openContext && state.openContext.page !== page) {
      state.openContext = null;  // a section belongs to its page; coming back later doesn't revive it
    }
    // Every key every time, empty when it doesn't apply: before the first message the widget
    // merges what it is given into what it holds, so a key left out would keep the section of
    // a page the visitor has left (Chatwoot v4.18 widget, setPendingCustomAttributes).
    var attrs = { docs_page: page, docs_lang: pageLocale(), docs_placement: "", docs_section: "" };
    var context = state.openContext;
    if (context && context.page === page) {
      attrs.docs_placement = context.placement;
      attrs.docs_section = context.heading || "";
    }
    var key = JSON.stringify(attrs);
    if (!force && state.taggedKey === key) {
      return;
    }
    state.taggedKey = key;
    window.$chatwoot.setConversationCustomAttributes(attrs);
  }

  // The cookieless analytics (analytics-cookieless.js) get the same event without consent,
  // so nothing is remembered on the device for them: once per chat per page load here,
  // and reports count distinct chat_id values.
  var cookielessCounted = {};

  // A chat starts with the visitor's own message: message_type 0 ("incoming"). Joy's replies,
  // engineers' messages and activity lines arrive as chatwoot:on-message too (Chatwoot v4.18,
  // widget/helpers/actionCable.js), and counting those inflated the starts until 2026-11-29.
  // The page can't tell a first message from a reply after a reload (nothing is remembered on the
  // device for this), so the event comes once per chat per page load: reports take each chat_id's
  // earliest event as its start and its placement, and later ones as the same chat going on.
  function countChatStart(event) {
    var data = event && event.detail;
    var id = data && data.conversation_id;
    if (!id || !(data.message_type === 0 || data.message_type === "incoming")) {
      return;
    }
    if (!cookielessCounted[id]) {
      cookielessCounted[id] = true;
      cookieless("joy_chat_started", { chat_id: String(id), chat_lang: pageLocale(),
                                       via: state.openedPlacement || (state.restored ? "restored" : "launcher"),
                                       device: deviceClass() });
    }
    if (!Array.isArray(window.dataLayer)) {
      return;
    }
    var counted = (storageGet("localStorage", CHAT_COUNTED_KEY) || "").split(",");
    if (counted.indexOf(String(id)) !== -1) {
      return;
    }
    counted.push(String(id));
    storageSet("localStorage", CHAT_COUNTED_KEY, counted.slice(-20).join(","));
    // The same call the theme's gtag makes: dataLayer takes the arguments object.
    (function () {
      window.dataLayer.push(arguments);
    })("event", "joy_chat_started", { chat_id: String(id), chat_lang: pageLocale() });
  }

  function openChatwootIfRequested() {
    if (!state.openRequested || !state.widgetReady || !window.$chatwoot) {
      return;
    }
    state.openRequested = false;
    window.$chatwoot.toggle("open");
  }

  // Every button opens the chat through here. placement: launcher, teaser, home or section;
  // context: { product, section, heading } for a button under a section; button: the home
  // invitation's or a section's button, which shows the loading and, if it fails, the note.
  function openChat(placement, context, button) {
    if (state.openRequested) {
      if (!button || button === clickedButton) {
        return;  // already on its way
      }
      // Another button while the chat loads takes the request over: its section, its feedback.
      setLoading(false);
    }
    clickedButton = button || null;
    context = context || {};
    state.openedVia = placement;
    state.openContext = { placement: placement, page: window.location.pathname, product: context.product || null,
                          section: context.section || null, heading: context.heading || null };
    step("joy_cta_click", placement, state.openContext);
    storageSet("localStorage", ENGAGED_KEY, "1");
    removeTeaser();
    removeFailedNote();
    state.opening = { placement: placement, product: state.openContext.product,
                      section: state.openContext.section, at: Date.now() };
    state.openRequested = true;
    if (state.widgetReady && window.$chatwoot) {
      if (window.$chatwoot.isOpen) {
        state.opening = null;  // already open: Chatwoot won't announce it again
      }
      tagConversation();
      openChatwootIfRequested();
      return;
    }
    if (state.failed) {
      retryWidget();
    }
    state.failed = false;
    setLoading(true);
    loadWidget(state.config);
    armReadyTimeout();
  }

  // After a failure: a script that never ran is requested again; a widget whose SDK ran but whose
  // frame loaded and never answered gets its frame reloaded (running the SDK twice would double
  // its handlers). A frame still loading, on a slow connection, is left to finish for one more
  // timeout; if it still hasn't loaded by the next click (or has been loading for two timeouts),
  // it is taken as stuck and reloaded too. Reloading puts a fresh copy of the frame in its place:
  // Chrome ignores src = src while that address is still loading, and the SDK always finds its
  // frame by id (IFrameHelper.getAppFrame, v4.18).
  function retryWidget() {
    if (window.$chatwoot) {
      watchFrame();
      var frame = document.getElementById("chatwoot_live_chat_widget");
      if (!frame || !frame.src) {
        return;
      }
      var stuck = state.frameWaits >= 1 || (!!state.frameSince &&
        Date.now() - state.frameSince >= 2 * chatTiming("readyTimeoutMs", READY_TIMEOUT_MS));
      if (state.frameLoaded || stuck) {
        frame.parentNode.replaceChild(frame.cloneNode(false), frame);
        watchFrame();  // the new frame: not loaded yet
      } else {
        state.frameWaits = (state.frameWaits || 0) + 1;
      }
      return;
    }
    var script = document.getElementById(CHATWOOT_SCRIPT_ID);
    if (script && script.parentNode) {
      script.parentNode.removeChild(script);
    }
    state.scriptRequested = false;
  }

  function avatarUrl() {
    try {
      return new URL("../images/joy-avatar.svg", SCRIPT_SRC || window.location.href).href;
    } catch (error) {
      return "/images/joy-avatar.svg";
    }
  }

  function face(size, className) {
    var img = document.createElement("img");
    img.src = avatarUrl();
    img.alt = "";
    img.width = size;
    img.height = size;
    if (className) {
      img.className = className;
    }
    return img;
  }

  function removeById(id) {
    var node = document.getElementById(id);
    if (node && node.parentNode) {
      node.parentNode.removeChild(node);
    }
  }

  function removeTeaser() {
    removeById(TEASER_ID);
  }

  function removeFailedNote() {
    removeById(FAILED_ID);
  }

  function removeLauncher() {
    removeTeaser();
    removeById(LAUNCHER_ID);
  }

  function pageProductSlug() {
    var parts = window.location.pathname.split("/").filter(Boolean);
    for (var i = parts.length - 1; i >= 0; i -= 1) {
      if (Object.prototype.hasOwnProperty.call(PRODUCT_NAMES, parts[i])) {
        return parts[i];
      }
    }
    return null;
  }

  function pageProduct() {
    var slug = pageProductSlug();
    return slug ? PRODUCT_NAMES[slug] : null;
  }

  // The section being read: the last chapter (h2) above the middle of the screen, with its
  // subsection (h3); both texts count ("Mounting" sits inside "Installation and wiring").
  function sectionInView() {
    var headings = document.querySelectorAll(".md-content h2, .md-content h3");
    var chapter = null;
    var sub = "";
    for (var i = 0; i < headings.length; i += 1) {
      if (headings[i].getBoundingClientRect().top > window.innerHeight / 2) {
        break;
      }
      if (headings[i].tagName === "H2") {
        chapter = headings[i];
        sub = "";
      } else {
        sub = headings[i].textContent || "";
      }
    }
    if (!chapter) {
      return null;
    }
    var text = sub + " " + (chapter.textContent || "");
    var kind = WIRING_RE.test(text) ? "wiring" : (TROUBLE_RE.test(text) ? "trouble" : null);
    return { key: chapter.id || chapter.textContent, kind: kind };
  }

  function pdfDownloaded(product) {
    return (storageGet("sessionStorage", TEASER_PDF_KEY) || "").split("|").indexOf(product) !== -1;
  }

  // Who downloads a product's PDF has what they came for.
  document.addEventListener("click", function (event) {
    var link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
    var product = pageProduct();
    if (!link || !product || !/\.pdf(\?|#|$)/i.test(link.getAttribute("href") || "")) {
      return;
    }
    var done = (storageGet("sessionStorage", TEASER_PDF_KEY) || "").split("|").filter(Boolean);
    if (done.indexOf(product) === -1) {
      done.push(product);
      storageSet("sessionStorage", TEASER_PDF_KEY, done.join("|"));
    }
  }, true);

  // Searches, from pagefind-modal-search.js. They live through page changes (a search often
  // ends on another page); opening a result means the visitor found something.
  var searches = { noResult: false, recent: [] };
  window.addEventListener("trikdocs:search-settled", function (event) {
    var detail = (event && event.detail) || {};
    var now = Date.now();
    if (detail.scope === "none") {
      searches.noResult = true;
    }
    searches.recent = searches.recent.filter(function (item) {
      return now - item.at < TEASER_SEARCH_WINDOW_MS && item.term !== detail.term;
    });
    searches.recent.push({ term: detail.term, at: now });
  });
  window.addEventListener("trikdocs:search-result-opened", function () {
    searches.noResult = false;
    searches.recent = [];
  });

  function searchSignal() {
    return searches.noResult || searches.recent.length >= 2;
  }

  function overlayOpen() {
    var consent = document.getElementById("__consent");
    var search = document.getElementById("__search");
    return (consent && !consent.hidden) || (search && search.checked)
      || !!document.querySelector(".glightbox-open, .gslide.current, dialog[open]");
  }

  // Watches the page for a reason to invite; starts again on every page (navigation.instant
  // swaps pages without reloading this script).
  function scheduleTeaser() {
    window.clearInterval(state.teaserTimer);
    state.teaserPage = window.location.pathname;
    if (storageGet("sessionStorage", TEASER_DISMISSED_KEY) === "1"
        || storageGet("sessionStorage", TEASER_SHOWN_KEY) === "1") {
      return;
    }
    var product = pageProduct();
    if (!product) {
      return;  // home, categories, FAQ: no invitation
    }
    var timing = window.__trikdocsTeaserTiming || {};
    var dwellMs = typeof timing.dwellMs === "number" ? timing.dwellMs : TEASER_DWELL_MS;
    var returnGapMs = typeof timing.returnGapMs === "number" ? timing.returnGapMs : TEASER_RETURN_GAP_MS;
    var quietMs = typeof timing.quietMs === "number" ? timing.quietMs : TEASER_QUIET_MS;
    var page = window.location.pathname;
    var reading = 0;            // ms with the tab visible and no overlay
    var last = Date.now();
    var busyAt = 0;             // when an overlay was last open
    var current = null;         // the section in view now
    var seen = {};              // section key -> { leftAt, returns, kind }
    var eligibleSent = false;
    state.teaserTimer = window.setInterval(function () {
      var now = Date.now();
      var elapsed = Math.min(now - last, 2000);  // a throttled timer must not count a long gap
      last = now;
      if (window.location.pathname !== page || state.openRequested || state.opened) {
        window.clearInterval(state.teaserTimer);
        return;
      }
      if (document.visibilityState !== "visible" || overlayOpen()) {
        busyAt = now;
        return;
      }
      reading += elapsed;
      var section = sectionInView();
      var key = section ? section.key : null;
      if (key !== (current && current.key)) {
        if (current && seen[current.key]) {
          seen[current.key].leftAt = reading;
        }
        if (section && section.kind) {
          var item = seen[key];
          if (!item) {
            seen[key] = { leftAt: null, returns: 0, kind: section.kind };
          } else if (item.leftAt !== null && reading - item.leftAt >= returnGapMs) {
            item.returns += 1;
          }
        }
        current = section;
      }
      var trigger = null;
      var kind = "product";
      if (searchSignal()) {
        trigger = "search";
      } else if (reading >= dwellMs) {
        for (var k in seen) {
          if (Object.prototype.hasOwnProperty.call(seen, k) && seen[k].returns >= 2) {
            trigger = "reread";
            kind = seen[k].kind;
            break;
          }
        }
      }
      if (!trigger || now - busyAt < quietMs) {
        return;
      }
      window.clearInterval(state.teaserTimer);
      var props = { trigger: trigger, product: product, chat_lang: pageLocale(),
                    reading_band: reading < 120000 ? "<2m" : (reading < 300000 ? "2-5m" : "5m+") };
      if (pdfDownloaded(product)) {
        if (!eligibleSent) {
          cookieless("joy_teaser_eligible", Object.assign({ suppressed: "pdf" }, props));
        }
        return;
      }
      cookieless("joy_teaser_eligible", props);
      eligibleSent = true;
      showTeaser((labels()[kind] || labels().product).replace("{p}", product), props);
    }, 250);
  }

  function showTeaser(line, props) {
    if (state.openRequested || document.getElementById(TEASER_ID) || !document.getElementById(LAUNCHER_ID)) {
      return;
    }
    var text = labels();
    var teaser = document.createElement("div");
    teaser.id = TEASER_ID;
    teaser.className = "trikdocs-chat-teaser";
    teaser.setAttribute("role", "status");
    var body = document.createElement("span");
    body.textContent = line;
    var close = document.createElement("button");
    close.type = "button";
    close.className = "trikdocs-chat-teaser-close";
    close.setAttribute("aria-label", text.close);
    close.textContent = "×";
    close.addEventListener("click", function (event) {
      event.stopPropagation();
      storageSet("sessionStorage", TEASER_DISMISSED_KEY, "1");
      cookieless("joy_teaser_action", Object.assign({ action: "dismiss" }, props));
      removeTeaser();
    });
    teaser.appendChild(body);
    teaser.appendChild(close);
    teaser.addEventListener("click", function () {
      cookieless("joy_teaser_action", Object.assign({ action: "open" }, props));
      openChat("teaser");
    });
    document.body.appendChild(teaser);
    storageSet("sessionStorage", TEASER_SHOWN_KEY, "1");
    cookieless("joy_teaser_shown", props);
    state.teaserShown = true;
  }

  // "The chat didn't load", with the support address: under the button that was clicked, or next
  // to the corner button.
  function showFailedNote() {
    removeTeaser();
    removeFailedNote();
    var text = labels();
    var note = document.createElement("div");
    note.id = FAILED_ID;
    note.setAttribute("role", "alert");
    var body = document.createElement("span");
    var parts = text.failed.split("{email}");
    body.appendChild(document.createTextNode(parts[0]));
    var link = document.createElement("a");
    link.href = "mailto:" + SUPPORT_EMAIL;
    link.textContent = SUPPORT_EMAIL;
    body.appendChild(link);
    body.appendChild(document.createTextNode(parts[1] || ""));
    note.appendChild(body);
    if (clickedButton && clickedButton.isConnected && !clickedButton.hidden) {
      note.className = "trikdocs-chat-failed trikdocs-chat-failed--inline";
      note.setAttribute("data-pagefind-ignore", "");
      clickedButton.parentNode.insertBefore(note, clickedButton.nextSibling);
      return;
    }
    note.className = "trikdocs-chat-teaser trikdocs-chat-failed";
    var close = document.createElement("button");
    close.type = "button";
    close.className = "trikdocs-chat-teaser-close";
    close.setAttribute("aria-label", text.close);
    close.textContent = "×";
    close.addEventListener("click", removeFailedNote);
    note.appendChild(close);
    document.body.appendChild(note);
  }

  // "Opening the chat…" on the corner button and on the button that was clicked, right away
  // (before 2026-11-30 a click on the home invitation changed only the corner button's small line).
  function setLoading(loading) {
    var launcher = document.getElementById(LAUNCHER_ID);
    if (launcher) {
      var sub = launcher.querySelector(".trikdocs-chat-launcher__sub");
      launcher.classList.toggle("is-loading", loading);
      launcher.setAttribute("aria-busy", loading ? "true" : "false");
      if (sub) {
        sub.textContent = loading ? labels().loading : labels().launcherSub;
      }
    }
    if (!clickedButton) {
      return;
    }
    var label = clickedButton.querySelector(".trikdocs-chat-label") || clickedButton;
    if (loading) {
      if (!clickedButton.hasAttribute("data-label")) {
        clickedButton.setAttribute("data-label", label.textContent);
      }
      label.textContent = labels().loading;
    } else if (clickedButton.hasAttribute("data-label")) {
      label.textContent = clickedButton.getAttribute("data-label");
      clickedButton.removeAttribute("data-label");
    }
    clickedButton.classList.toggle("is-loading", loading);
    clickedButton.setAttribute("aria-busy", loading ? "true" : "false");
  }

  // Counts a way in once it has been on screen (half of it, for a moment's look), once per page.
  function countShown(node, placement, context) {
    if (!("IntersectionObserver" in window)) {
      step("joy_cta_shown", placement, context);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i += 1) {
        if (entries[i].isIntersecting) {
          observer.disconnect();
          step("joy_cta_shown", placement, context);
          return;
        }
      }
    }, { threshold: 0.5 });
    observer.observe(node);
  }

  function renderLauncher(config) {
    var existing = document.getElementById(LAUNCHER_ID);
    if (existing && existing.getAttribute("data-lang") !== pageLocale() && !state.openRequested) {
      removeById(LAUNCHER_ID);  // instant navigation to another language: its own words
    }
    if (document.getElementById(LAUNCHER_ID)) {
      // a new page (sync also runs again for the same page: document$, pageshow)
      if (state.teaserPage !== window.location.pathname) {
        removeTeaser();  // a bubble about the previous page
        scheduleTeaser();
      }
      countLauncherShown();
      return;
    }

    var text = labels();
    var button = document.createElement("button");
    button.id = LAUNCHER_ID;
    button.type = "button";
    button.className = "trikdocs-chat-launcher";
    button.setAttribute("data-lang", pageLocale());
    button.title = text.launcher;
    var faceBox = document.createElement("span");
    faceBox.className = "trikdocs-chat-launcher__face";
    faceBox.appendChild(face(48));
    var dot = document.createElement("span");
    dot.className = "trikdocs-chat-online-dot";
    dot.setAttribute("aria-hidden", "true");
    faceBox.appendChild(dot);
    var label = document.createElement("span");
    label.className = "trikdocs-chat-launcher__text";
    var title = document.createElement("span");
    title.className = "trikdocs-chat-launcher__title";
    title.textContent = text.launcherTitle;
    var sub = document.createElement("span");
    sub.className = "trikdocs-chat-launcher__sub";
    sub.textContent = text.launcherSub;
    label.appendChild(title);
    label.appendChild(sub);
    button.appendChild(faceBox);
    button.appendChild(label);
    button.addEventListener("click", function () {
      openChat("launcher");
    });
    document.body.appendChild(button);
    scheduleTeaser();
    countLauncherShown();
  }

  function countLauncherShown() {
    var page = window.location.pathname;
    if (state.launcherCountedPage !== page) {
      state.launcherCountedPage = page;
      step("joy_cta_shown", "launcher");
    }
  }

  // The home page's invitation: generate_homepage.py leaves an empty, hidden slot; it shows only
  // where the chat is on. Example questions are text, not buttons: Chatwoot has no way to put a
  // question into its box (checked in v4.18), and making a visitor type it twice is worse.
  function renderInvite() {
    var slot = document.querySelector(INVITE_SELECTOR);
    if (!slot) {
      return;
    }
    if (slot.getAttribute("data-filled") !== "1") {
      var text = labels();
      var placement = slot.getAttribute("data-chat-placement") || "home";
      slot.textContent = "";
      slot.appendChild(face(56, "trikdocs-chat-invite__face"));
      var body = document.createElement("div");
      body.className = "trikdocs-chat-invite__body";
      var title = document.createElement("p");
      title.className = "trikdocs-chat-invite__title";
      title.textContent = text.inviteTitle;
      var intro = document.createElement("p");
      intro.textContent = text.inviteText;
      var lead = document.createElement("p");
      lead.className = "trikdocs-chat-invite__lead";
      lead.textContent = text.inviteLead;
      var list = document.createElement("ul");
      list.className = "trikdocs-chat-invite__examples";
      text.inviteExamples.forEach(function (example) {
        var item = document.createElement("li");
        item.textContent = example;
        list.appendChild(item);
      });
      var button = document.createElement("button");
      button.type = "button";
      button.className = "md-button md-button--primary trikdocs-chat-invite__button";
      button.textContent = text.inviteButton;
      button.addEventListener("click", function () {
        openChat(placement, null, button);
      });
      body.appendChild(title);
      body.appendChild(intro);
      body.appendChild(lead);
      body.appendChild(list);
      body.appendChild(button);
      slot.appendChild(body);
      slot.setAttribute("data-filled", "1");
      countShown(slot, placement);
    }
    slot.hidden = false;
  }

  function headingText(heading) {
    var copy = heading.cloneNode(true);
    var links = copy.querySelectorAll(".headerlink");
    for (var i = 0; i < links.length; i += 1) {
      links[i].parentNode.removeChild(links[i]);
    }
    return (copy.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120);
  }

  // The buttons under the wiring chapter and the LED section of ASK_PRODUCTS' pages.
  function renderAsks() {
    var slug = pageProductSlug();
    if (!slug || !ASK_PRODUCTS[slug] || !/^\/(en|lt|es|ru)\//.test(window.location.pathname)) {
      return;
    }
    var root = document.querySelector(".md-content article") || document.querySelector(".md-content");
    if (!root) {
      return;
    }
    var product = PRODUCT_NAMES[slug];
    var text = labels();
    var first = function (selector, pattern) {
      var nodes = root.querySelectorAll(selector);
      for (var i = 0; i < nodes.length; i += 1) {
        if (pattern.test(headingText(nodes[i]))) {
          return nodes[i];
        }
      }
      return null;
    };
    [[first("h2", ASK_WIRING_RE), "wiring", text.askWiring],
     [first("h3", ASK_LED_RE), "led", text.askLed]].forEach(function (entry) {
      var heading = entry[0];
      if (!heading) {
        return;
      }
      var next = heading.nextElementSibling;
      if (next && next.classList && next.classList.contains(ASK_CLASS)) {
        next.hidden = false;
        return;
      }
      var context = { product: product, section: entry[1], heading: headingText(heading) };
      var button = document.createElement("button");
      button.type = "button";
      button.className = ASK_CLASS;
      button.title = text.launcher;
      button.setAttribute("data-pagefind-ignore", "");
      button.appendChild(face(22));
      var label = document.createElement("span");
      label.className = "trikdocs-chat-label";
      label.textContent = entry[2].replace("{p}", product);
      button.appendChild(label);
      button.addEventListener("click", function () {
        openChat("section", context, button);
      });
      heading.parentNode.insertBefore(button, heading.nextSibling);
      countShown(button, "section", context);
    });
  }

  function hidePlacements() {
    var note = document.getElementById(FAILED_ID);
    if (note && note.classList.contains("trikdocs-chat-failed--inline")) {
      removeFailedNote();  // it goes with the button it is under
    }
    var slot = document.querySelector(INVITE_SELECTOR);
    if (slot) {
      slot.hidden = true;
    }
    var asks = document.querySelectorAll("." + ASK_CLASS);
    for (var i = 0; i < asks.length; i += 1) {
      asks[i].hidden = true;
    }
  }

  function sync() {
    var config = readConfig();
    if (state.openContext && state.openContext.page !== window.location.pathname) {
      state.openContext = null;  // a section belongs to its page, also while the widget is loading
    }

    state.config = config;
    if (!config) {
      state.reason = "missing-config";
      removeLauncher();
      hidePlacements();
      return;
    }

    state.hostMatched = config.hosts.indexOf(window.location.hostname) !== -1;
    if (!state.hostMatched) {
      state.permitted = false;
      state.reason = "host-mismatch";
      removeLauncher();
      hidePlacements();
      return;
    }

    updatePreviewState(config.previewQuery);
    var configured = !!(config.chatwoot.baseUrl && config.chatwoot.websiteToken);
    state.permitted = config.enabled && configured && (!config.previewOnly || state.previewEnabled);

    if (!state.permitted) {
      state.reason = config.enabled && configured ? "preview-gated" : "disabled";
      removeLauncher();
      hidePlacements();
      return;
    }

    // The home invitation and the section buttons work before and after the widget loads.
    if (state.online || state.widgetReady) {
      renderInvite();
      renderAsks();
    } else {
      hidePlacements();
    }

    // Once the widget is on the page it brings its own launcher. While it is loading (or after
    // it failed to come) the corner button that asked for it stays.
    if (state.widgetReady) {
      state.reason = "widget-loaded";
      removeLauncher();
      return;
    }
    if (state.scriptRequested && !state.failed) {
      state.reason = "widget-loading";
      return;
    }

    if (!state.online) {
      state.reason = "offline";
      removeLauncher();
      return;
    }

    if (storageGet("localStorage", ENGAGED_KEY) === "1" && !state.failed) {
      state.reason = "restored";
      state.restored = true;
      loadWidget(config);
      removeLauncher();
      return;
    }

    state.reason = state.failed ? "widget-failed" : "launcher";
    renderLauncher(config);
  }

  function subscribe() {
    if (state.subscribed) {
      return;
    }
    state.subscribed = true;

    if (window.document$ && typeof window.document$.subscribe === "function") {
      window.document$.subscribe(sync);
    }
    // a page from the back-forward cache: connectivity may have changed meanwhile
    window.addEventListener("pageshow", function (event) {
      if (event && event.persisted) {
        state.online = navigator.onLine !== false;
      }
      sync();
    });
    window.addEventListener("online", function () {
      state.online = true;
      sync();
    });
    window.addEventListener("offline", function () {
      state.online = false;
      sync();
    });
  }

  subscribe();
  sync();
})();
