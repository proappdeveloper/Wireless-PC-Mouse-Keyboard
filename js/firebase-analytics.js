// ========================================================================
// Firebase Web Analytics — Complete Visitor & Engagement Event Tracking
// ========================================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyCGTqJoMT72J7Ukz0sqJ8hvzrPID9SIyHA",
  authDomain: "wireless-pc-mouse--website.firebaseapp.com",
  projectId: "wireless-pc-mouse--website",
  storageBucket: "wireless-pc-mouse--website.firebasestorage.app",
  messagingSenderId: "606283112583",
  appId: "1:606283112583:web:8b1aaf064587a89030d822",
  measurementId: "G-6C4XGJ6WF2"
};

let analytics = null;
try {
  const app = initializeApp(firebaseConfig);
  analytics = getAnalytics(app);
} catch (_) {
  // Fail gracefully if blocked by privacy extensions or ad blockers
}

function trackEvent(eventName, params = {}) {
  if (!analytics) return;
  try {
    logEvent(analytics, eventName, params);
  } catch (_) {}
}

function getDeviceCategory() {
  const w = window.innerWidth || 1200;
  if (w <= 600) return "mobile";
  if (w <= 992) return "tablet";
  return "desktop";
}

function getPlacement(el) {
  if (el.closest(".hero")) return "hero";
  if (el.closest(".navbar")) return "navbar";
  if (el.closest("#downloads")) return "download_hub";
  if (el.closest("#download-stats")) return "download_stats";
  if (el.closest(".footer")) return "footer";
  return "page_body";
}

document.addEventListener("DOMContentLoaded", () => {
  const pageStartMs = Date.now();
  const pagePath = window.location.pathname || "/";
  let maxScrollPct = 0;

  // 1. Initial Page Visit Context
  let refHost = "direct";
  try {
    if (document.referrer) refHost = new URL(document.referrer).hostname || "direct";
  } catch (_) {}

  trackEvent("site_visit", {
    page_path: pagePath.slice(0, 100),
    page_title: (document.title || "").slice(0, 100),
    device_type: getDeviceCategory(),
    referrer_host: refHost.slice(0, 60)
  });

  // 2. Capture-phase Click Tracking: Downloads, Store CTAs, Nav, Legal & Outbound Links
  document.addEventListener(
    "click",
    (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;
      const link = target.closest("a[href]");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const placement = getPlacement(link);
      const label = (link.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);

      // A. File & Store Downloads
      if (href.includes("WirelessReceiverSetup.exe")) {
        trackEvent("download_click", {
          item_name: "windows_setup_exe",
          placement,
          link_text: label
        });
        return;
      }
      if (href.includes("WirelessReceiver-Portable.zip")) {
        trackEvent("download_click", {
          item_name: "windows_portable_zip_direct",
          placement,
          link_text: label
        });
        return;
      }
      if (href.includes("1FfXnG2RXob0UIlerBjoZ9GtfdWJ1LGSu")) {
        trackEvent("download_click", {
          item_name: "windows_portable_zip_drive",
          placement,
          link_text: label
        });
        return;
      }
      if (href.includes("app-release.apk")) {
        trackEvent("download_click", {
          item_name: "android_apk_direct",
          placement,
          link_text: label
        });
        return;
      }
      if (href.includes("play.google.com")) {
        trackEvent("download_click", {
          item_name: "google_play_store",
          placement,
          link_text: label
        });
        return;
      }

      // B. Legal Pages
      if (href.includes("privacy.html") || href.includes("terms.html")) {
        trackEvent("legal_page_click", {
          target_page: href.includes("privacy") ? "privacy_policy" : "terms_conditions",
          placement
        });
        return;
      }

      // C. Support Email & Other Outbound Links
      if (href.startsWith("mailto:")) {
        trackEvent("support_email_click", { placement });
        return;
      }
      if (href.startsWith("http")) {
        trackEvent("outbound_click", {
          destination: href.slice(0, 100),
          placement
        });
        return;
      }

      // D. In-Page Navigation Anchors
      if (href.startsWith("#") && href.length > 1) {
        trackEvent("nav_click", {
          target_section: href.slice(1, 50),
          placement
        });
      }
    },
    true
  );

  // 3. Interactive Showcase Tab Switches
  document.querySelectorAll(".showcase-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      trackEvent("showcase_tab_view", {
        tab_name: (tab.getAttribute("data-target") || "unknown").slice(0, 40)
      });
    });
  });

  // 4. FAQ Accordion Expand Events (tracks only opens, not closes)
  document.querySelectorAll(".faq-item").forEach((item, index) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      // Runs after main.js toggles .open, or inspect current class cleanly on next tick
      setTimeout(() => {
        if (item.classList.contains("open")) {
          const title = (btn.querySelector("span")?.textContent || "").trim().slice(0, 80);
          trackEvent("faq_expand", {
            question_index: index + 1,
            question_title: title
          });
        }
      }, 0);
    });
  });

  // 5. Mobile Navigation Menu Toggle
  const navToggle = document.getElementById("navToggle");
  if (navToggle) {
    navToggle.addEventListener("click", () => {
      setTimeout(() => {
        trackEvent("mobile_menu_toggle", {
          state: navToggle.classList.contains("open") ? "open" : "closed"
        });
      }, 0);
    });
  }

  // 6. Section Visibility Tracking (fires once per section per visit)
  const seenSections = new Set();
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          if (id && !seenSections.has(id)) {
            seenSections.add(id);
            trackEvent("section_view", {
              section_id: id.slice(0, 40),
              device_type: getDeviceCategory()
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll("section[id]").forEach((sec) => {
      sectionObserver.observe(sec);
    });
  }

  // 7. Scroll Depth Milestones (25%, 50%, 75%, 100% — once per threshold)
  const scrollMilestones = [25, 50, 75, 100];
  const reachedMilestones = new Set();
  let scrollRafPending = false;

  window.addEventListener(
    "scroll",
    () => {
      if (scrollRafPending) return;
      scrollRafPending = true;
      requestAnimationFrame(() => {
        scrollRafPending = false;
        const docEl = document.documentElement;
        const scrollable = Math.max(1, docEl.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
        if (pct > maxScrollPct) maxScrollPct = pct;

        for (const m of scrollMilestones) {
          if (pct >= m && !reachedMilestones.has(m)) {
            reachedMilestones.add(m);
            trackEvent("scroll_depth", {
              percent_scrolled: m,
              page_path: pagePath.slice(0, 100)
            });
          }
        }
      });
    },
    { passive: true }
  );

  // 8. Page Engagement Summary on Tab Hide / Exit
  let summarySent = false;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && !summarySent) {
      summarySent = true;
      const engagedSec = Math.round((Date.now() - pageStartMs) / 1000);
      trackEvent("page_engagement_summary", {
        engaged_seconds: engagedSec,
        max_scroll_percent: maxScrollPct,
        page_path: pagePath.slice(0, 100)
      });
    }
  });
});
