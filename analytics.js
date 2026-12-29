// Google Analytics, only after the visitor accepts. Shared by the home page and the apps.
(() => {
  const CONTAINER = "GTM-P4S6LBJL", LIVE = "somewhat-singular.github.io", KEY = "analytics";
  const privacy = new URL("privacy.html", document.currentScript.src).href;
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = v => { try { localStorage.setItem(KEY, v); } catch { /* storage blocked: ask again next time */ } };

  let loaded = false;
  function load() {
    if (loaded || location.hostname !== LIVE) return; // never from a local copy
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("js", new Date());
    dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + CONTAINER;
    document.head.append(s);
  }

  function forget() {
    for (const c of document.cookie.split("; ")) {
      const name = c.split("=")[0];
      if (!/^_ga(_|$)/.test(name)) continue;
      for (const domain of ["", "; domain=" + location.hostname, "; domain=." + location.hostname]) document.cookie = name + "=; path=/; max-age=0" + domain;
    }
  }

  function choose(v) {
    save(v);
    if (v === "yes") return load();
    forget();
    if (loaded) location.reload(); // stops the script already running
  }

  function banner() {
    const host = document.createElement("div"), root = host.attachShadow({ mode: "open" });
    root.innerHTML = `<style>
      section { position: fixed; z-index: 20; left: 16px; right: 16px; bottom: 16px; max-width: 460px; box-sizing: border-box; padding: 16px; border: 1px solid #56616b; border-radius: 12px; background: #101820; color: #F4F6F8; font: 400 14px/1.5 Poppins, system-ui, sans-serif; }
      p { margin: 0 0 12px; } a { color: #FFB000; } div { display: flex; gap: 12px; }
      button { flex: 1; height: 36px; border: 1px solid #F4F6F8; border-radius: 6px; background: #F4F6F8; color: #101820; font: 600 14px Poppins, system-ui, sans-serif; cursor: pointer; }
      :is(a, button):focus-visible { outline: 2px solid #FFB000; outline-offset: 2px; }
    </style>
    <section aria-label="Analytics cookies"><p>May this site use Google Analytics cookies to count visits? Nothing is sent to Google unless you accept. <a>Privacy</a></p>
    <div><button value="no">Decline</button><button value="yes">Accept</button></div></section>`;
    root.querySelector("a").href = privacy;
    for (const b of root.querySelectorAll("button")) b.onclick = () => { host.remove(); choose(b.value); };
    document.body.append(host);
  }

  // The privacy page has its own buttons, to change the choice at any time.
  function settings(box) {
    const show = () => { box.querySelector("[role=status]").textContent = { yes: "You accepted analytics.", no: "You declined analytics." }[read()] || "You have not chosen yet, so analytics is off."; };
    for (const b of box.querySelectorAll("button")) b.onclick = () => { choose(b.value); show(); };
    box.hidden = false;
    show();
  }

  function start() {
    const box = document.getElementById("analytics-choice");
    if (read() === "yes") load(); else forget(); // Google can write a cookie again while the page reloads
    if (box) settings(box); else if (!read()) banner();
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start); else start();
})();
