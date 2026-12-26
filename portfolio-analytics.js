(() => {
  "use strict";
  // Load the same attribution layer on dashboard and 5S pages that do not include it directly.
  if (!document.querySelector('script[src*="site-identity.js"]') && !document.getElementById("portfolio-owner-style")) {
    const ownerScript=document.createElement("script");
    ownerScript.src="site-identity.js?v=20261226-watermark";
    document.head.append(ownerScript);
  }
  const measurementId = "G-10NKQJWS91";
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return;

  const preference = "portfolio_analytics_choice_v1";
  let started = false;
  let sessionChoice = null;
  const dashboard = /(?:^|\/)dashboard\.html$/.test(location.pathname);
  const tabs = ["Executive", "Inventory", "Demand Forecast", "Purchasing", "Sales & Profit", "Cash Flow", "Supplier Performance"];
  const sections = ["about", "projects", "learning", "services", "contact"];
  const trackedSections = new Set();
  function readChoice() {
    try { return localStorage.getItem(preference) ?? sessionChoice; } catch { return sessionChoice; }
  }
  function saveChoice(choice) {
    sessionChoice = choice;
    try { localStorage.setItem(preference, choice); } catch {}
  }
  function track(event, params) {
    if (started && readChoice() !== "decline") window.gtag("event", event, params);
  }
  window.portfolioChatOutcome = (outcome, topic) => {
    if (outcome === "answered") {
      if (typeof topic === "string" && /^[\p{L}\p{N} .®&/()·-]{1,100}$/u.test(topic)) {
        track("chat_answered", {content_name: topic});
      }
    } else if (outcome === "unanswered") {
      track("chat_unanswered", {});
    } else if (outcome === "clarification") {
      track("chat_clarification", {});
    } else if (outcome === "error") {
      track("chat_error", {});
    }
  };
  window.portfolioDashboardOpened = (name) => {
    if (tabs.includes(name)) track("dashboard_view", { content_name: name });
  };
  function start() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, page_location: location.origin + location.pathname
    });
    track("page_view", { page_location: location.origin + location.pathname, page_title: dashboard ? "Dashboard gallery" : document.title });
    if (dashboard) {
      const activeButton = document.querySelector("#nav button.active");
      const name = activeButton?.dataset.tab || activeButton?.textContent.trim() || new URLSearchParams(location.search).get("tab");
      window.portfolioDashboardOpened(tabs.includes(name) ? name : tabs[0]);
    } else if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        for (const {isIntersecting, target} of entries) {
          if (isIntersecting && !trackedSections.has(target.id)) {
            trackedSections.add(target.id);
            track("section_view", { content_name: target.id });
            observer.unobserve(target);
          }
        }
      }, {rootMargin: "-15% 0px -45% 0px"});
      for (const id of sections) {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      }
    }
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    document.head.append(tag);
  }

  const panel = document.createElement("div");
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", "Analytics preferences");
  panel.style.cssText = "position:fixed;bottom:16px;right:16px;width:min(420px,calc(100vw - 32px));z-index:1000;padding:16px;background:#102334;color:#fff;border:1px solid #5b7b91;border-radius:12px;font:15px system-ui;box-shadow:0 6px 20px #0004";
  panel.innerHTML = '<p style="margin:0 0 10px">Allow optional Google Analytics to measure visits and the portfolio sections and dashboards opened?</p><button type="button" data-choice="allow">Allow analytics</button> <button type="button" data-choice="decline">Decline</button>';
  const settings = document.createElement("button");
  settings.type = "button";
  settings.textContent = "Analytics preferences";
  settings.style.cssText = "display:block;margin:12px auto;font:14px system-ui;padding:6px 10px";
  settings.addEventListener("click", () => { panel.hidden = !panel.hidden; });
  panel.addEventListener("click", event => {
    const choice = event.target.dataset.choice;
    if (!choice) return;
    saveChoice(choice);
    panel.hidden = true;
    if (choice === "allow") start();
    else if (started) {
      window["ga-disable-" + measurementId] = true;
      location.reload();
    }
  });
  const saved = readChoice();
  panel.hidden = saved !== null;
  document.body.append(settings, panel);
  window.portfolioLanguage?.apply(settings);
  window.portfolioLanguage?.apply(panel);
  if (saved === "allow") start();
})();
