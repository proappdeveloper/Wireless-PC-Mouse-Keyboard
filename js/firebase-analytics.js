// ========================================================================
// Firebase Web Analytics (Live Visitor & Conversion Event Tracking)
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
  // Fail silently if blocked by strict privacy extensions or ad blockers
}

document.addEventListener("DOMContentLoaded", () => {
  if (!analytics) return;

  const trackSelectors = [
    'a[href*="WirelessReceiverSetup.exe"]',
    'a[href*="WirelessReceiver-Portable.zip"]',
    'a[href*="1FfXnG2RXob0UIlerBjoZ9GtfdWJ1LGSu"]',
    'a[href*="app-release.apk"]',
    'a[href*="play.google.com"]'
  ];

  document.querySelectorAll(trackSelectors.join(",")).forEach((link) => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href") || "";
      let item = "unknown";
      if (href.includes("WirelessReceiverSetup.exe")) item = "windows_setup_exe";
      else if (href.includes("WirelessReceiver-Portable.zip")) item = "windows_portable_zip_direct";
      else if (href.includes("1FfXnG2RXob0UIlerBjoZ9GtfdWJ1LGSu")) item = "windows_portable_zip_drive";
      else if (href.includes("app-release.apk")) item = "android_apk_direct";
      else if (href.includes("play.google.com")) item = "google_play_store";

      logEvent(analytics, "download_click", {
        item_name: item,
        link_text: (link.textContent || "").trim().slice(0, 60)
      });
    });
  });

  document.querySelectorAll(".showcase-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      logEvent(analytics, "showcase_tab_view", {
        tab_name: tab.getAttribute("data-target") || "unknown"
      });
    });
  });
});
