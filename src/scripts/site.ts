type SiteData = {
  locale: string;
  thankYou: string;
  businessName: string;
  email: string;
  webhook: string;
  formsubmit: string;
  gtmId: string;
  ga4Id: string;
  clarityId: string;
  metaPixelId: string;
  adsConversionId: string;
  requireConsent: boolean;
  messages: { sending: string; error: string; mailSubject: string; mailFallback: string };
};

type Lead = Record<string, string | boolean>;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
  interface SubmitEvent {
    agentInvoked?: boolean;
    respondWith?: (response: Promise<unknown>) => void;
  }
}

const data: SiteData = JSON.parse(document.getElementById("site-data")?.textContent ?? "{}");

window.dataLayer = window.dataLayer || [];
const gtag = (...args: unknown[]) => {
  window.dataLayer.push(args);
};
const track = (event: string, params: Record<string, unknown> = {}) => {
  window.dataLayer.push({ event, ...params });
  if (data.ga4Id) gtag("event", event, params);
};

let analyticsLoaded = false;
function loadScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadAnalytics() {
  if (analyticsLoaded) return;
  analyticsLoaded = true;
  gtag("consent", "update", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
  if (data.gtmId) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${data.gtmId}`);
  }
  if (data.ga4Id) {
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", data.ga4Id);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${data.ga4Id}`);
  }
  if (data.clarityId) {
    const q: unknown[][] = [];
    window.clarity = (...args: unknown[]) => q.push(args);
    (window.clarity as unknown as { q: unknown[][] }).q = q;
    loadScript(`https://www.clarity.ms/tag/${data.clarityId}`);
  }
  if (data.metaPixelId) {
    const queue: unknown[][] = [];
    const fbq = (...args: unknown[]) => queue.push(args);
    Object.assign(fbq, { queue, loaded: true, version: "2.0" });
    window.fbq = fbq;
    fbq("init", data.metaPixelId);
    fbq("track", "PageView");
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
  }
}

function initAnalytics() {
  if (!data.gtmId && !data.ga4Id && !data.clarityId && !data.metaPixelId) return;
  if (!data.requireConsent) return loadAnalytics();
  gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  try {
    const stored = JSON.parse(localStorage.getItem("cookie_consent") ?? "null");
    if (stored?.analytics) loadAnalytics();
  } catch {}
  window.addEventListener("cookieConsentChanged", (e) => {
    if ((e as CustomEvent).detail?.analytics) loadAnalytics();
  });
}

async function deliverLead(lead: Lead): Promise<"sent" | "mail"> {
  const endpoint = data.webhook || (data.formsubmit ? `https://formsubmit.co/ajax/${data.formsubmit}` : "");
  if (!endpoint) {
    const lines = Object.entries(lead)
      .filter(([k, v]) => v !== "" && v !== false && !["locale", "pagePath", "referrer", "timestamp", "consent"].includes(k))
      .map(([k, v]) => `${k}: ${v}`);
    location.href = `mailto:${data.email}?subject=${encodeURIComponent(data.messages.mailSubject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    return "mail";
  }
  const body = data.webhook ? lead : { ...lead, _subject: `${data.messages.mailSubject} — ${data.businessName}`, _template: "table", _captcha: "false" };
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`Lead delivery failed: ${res.status}`);
  return "sent";
}

function initForms() {
  document.querySelectorAll<HTMLFormElement>("form[data-lead-form]").forEach((form) => {
    const status = form.querySelector<HTMLElement>("[data-form-status]");
    const button = form.querySelector<HTMLButtonElement>("button[type=submit]");
    const label = form.querySelector<HTMLElement>("[data-submit-label]");
    const idle = label?.textContent ?? "";

    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea").forEach((field) => {
      const sync = () => {
        const invalid = !field.validity.valid;
        field.setAttribute("aria-invalid", String(invalid));
        const error = form.querySelector<HTMLElement>(`#${CSS.escape(field.id)}-error`);
        if (error) error.textContent = invalid ? field.dataset.error || field.validationMessage : "";
      };
      field.addEventListener("blur", () => field.value !== "" && sync());
      field.addEventListener("input", () => field.getAttribute("aria-invalid") === "true" && sync());
      field.addEventListener("invalid", (e) => {
        e.preventDefault();
        sync();
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (status) status.textContent = "";
      if (!form.checkValidity()) {
        form.querySelector<HTMLElement>(":invalid")?.focus();
        return;
      }
      const fd = new FormData(form);
      if (fd.get("company")) {
        location.href = data.thankYou;
        return;
      }
      fd.delete("company");
      const lead: Lead = {};
      fd.forEach((value, key) => {
        lead[key] = String(value);
      });
      lead.locale = data.locale;
      lead.pagePath = location.href;
      lead.referrer = document.referrer;
      lead.timestamp = new Date().toISOString();

      if (button) button.disabled = true;
      if (label) label.textContent = data.messages.sending;

      const job = deliverLead(lead).then((result) => {
        if (result === "mail") {
          if (status) status.textContent = data.messages.mailFallback;
          if (button) button.disabled = false;
          if (label) label.textContent = idle;
          return { ok: true, delivered: false };
        }
        track("generate_lead", { form_id: form.id, service: lead.service ?? "" });
        if (window.fbq) window.fbq("track", "Lead");
        if (data.adsConversionId) gtag("event", "conversion", { send_to: data.adsConversionId });
        if (!event.agentInvoked) location.href = data.thankYou;
        return { ok: true, delivered: true };
      });
      job.catch(() => {
        if (status) status.textContent = data.messages.error;
        if (button) button.disabled = false;
        if (label) label.textContent = idle;
      });
      if (event.agentInvoked && event.respondWith) event.respondWith(job);
    });
  });
}

function initDialog() {
  const dialog = document.querySelector<HTMLDialogElement>("dialog[data-estimate-dialog]");
  if (!dialog || typeof dialog.showModal !== "function") return;
  document.addEventListener("click", (event) => {
    const trigger = (event.target as Element).closest<HTMLElement>("[data-open-form-popup]");
    if (!trigger) return;
    event.preventDefault();
    const service = trigger.dataset.service;
    const select = dialog.querySelector<HTMLSelectElement>("select[name=service]");
    if (service && select) select.value = service;
    dialog.showModal();
    track("estimate_dialog_open", { source: trigger.dataset.source ?? "" });
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function initHeader() {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  if (!header) return;
  const sentinel = document.createElement("div");
  sentinel.style.cssText = "position:absolute;top:0;height:1px;width:1px;pointer-events:none";
  document.body.prepend(sentinel);
  new IntersectionObserver(([entry]) => header.toggleAttribute("data-scrolled", !entry.isIntersecting), {
    rootMargin: "80px 0px 0px 0px"
  }).observe(sentinel);

  const menu = document.querySelector<HTMLDialogElement>("dialog[data-mobile-menu]");
  const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  if (menu && toggle && typeof menu.showModal === "function") {
    toggle.addEventListener("click", () => {
      menu.showModal();
      toggle.setAttribute("aria-expanded", "true");
    });
    menu.addEventListener("close", () => toggle.setAttribute("aria-expanded", "false"));
    menu.addEventListener("click", (event) => {
      if (event.target === menu || (event.target as Element).closest("a")) menu.close();
    });
  }
}

function initMobileBar() {
  const bar = document.querySelector<HTMLElement>("[data-mobile-cta]");
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!bar || !hero) return bar?.removeAttribute("data-hidden");
  new IntersectionObserver(([entry]) => bar.toggleAttribute("data-hidden", entry.isIntersecting), { threshold: 0.35 }).observe(hero);
}

function initEvents() {
  document.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[href^='tel:'], a[href^='mailto:']");
    if (link) track(link.href.startsWith("tel:") ? "phone_click" : "email_click", { link_url: link.href });
  });
  document.querySelectorAll<HTMLDetailsElement>("details[data-faq]").forEach((d) => {
    d.addEventListener("toggle", () => {
      if (d.open) track("faq_expand", { question: d.querySelector("summary")?.textContent?.trim() ?? "" });
    });
  });
}

initAnalytics();
initForms();
initDialog();
initHeader();
initMobileBar();
initEvents();

export {};
