// ========================================================================
// Firebase Web Analytics & Live Package Download Counter
// ========================================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";
import {
  getFirestore,
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAax5gNwvPIkRaPSFYvLpVsNsWHPHQHXMA",
  authDomain: "wireless-pc-mouse-keyboa-a1c86.firebaseapp.com",
  projectId: "wireless-pc-mouse-keyboa-a1c86",
  storageBucket: "wireless-pc-mouse-keyboa-a1c86.firebasestorage.app",
  messagingSenderId: "1026721009914",
  appId: "1:1026721009914:web:aa8eeca6eb3e11b183f943",
  measurementId: "G-427WKNKXK8"
};

const LOCAL_STATS_KEY = "wpmc_download_counts_v1";

let analytics = null;
let db = null;

try {
  const app = initializeApp(firebaseConfig);
  analytics = getAnalytics(app);
  db = getFirestore(app);
} catch (err) {
  // Fail gracefully if blocked by privacy extensions or offline
}

function readLocalStats() {
  try {
    const raw = localStorage.getItem(LOCAL_STATS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        setupExeCount: Number(parsed.setupExeCount) || 0,
        portableZipCount: Number(parsed.portableZipCount) || 0
      };
    }
  } catch (_) {}
  return { setupExeCount: 0, portableZipCount: 0 };
}

function writeLocalStats(stats) {
  try {
    localStorage.setItem(LOCAL_STATS_KEY, JSON.stringify(stats));
  } catch (_) {}
}

function formatNumber(n) {
  return new Intl.NumberFormat("en-US").format(Math.max(0, Number(n) || 0));
}

function renderDownloadCounters(setupCount, portableCount) {
  const elTotal = document.getElementById("statTotalDownloads");
  const elSetup = document.getElementById("statSetupCount");
  const elPortable = document.getElementById("statPortableCount");

  const s = Math.max(0, Number(setupCount) || 0);
  const p = Math.max(0, Number(portableCount) || 0);
  const total = s + p;

  if (elTotal) elTotal.textContent = formatNumber(total);
  if (elSetup) elSetup.textContent = formatNumber(s);
  if (elPortable) elPortable.textContent = formatNumber(p);
}

async function incrementFirestoreCounter(packageKey) {
  if (!db) return false;
  const statsRef = doc(db, "stats", "downloads");

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(statsRef);
      const current = snap.exists() ? snap.data() : {};
      const curSetup = Number(current.setupExeCount) || 0;
      const curPortable = Number(current.portableZipCount) || 0;

      const nextSetup = packageKey === "setup" ? curSetup + 1 : curSetup;
      const nextPortable = packageKey === "portable" ? curPortable + 1 : curPortable;

      tx.set(statsRef, {
        setupExeCount: nextSetup,
        portableZipCount: nextPortable,
        totalDownloads: nextSetup + nextPortable,
        updatedAt: serverTimestamp()
      });
    });
    return true;
  } catch (_) {
    return false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize UI immediately with cached counts
  const initialLocal = readLocalStats();
  renderDownloadCounters(initialLocal.setupExeCount, initialLocal.portableZipCount);

  // Subscribe to live Firestore counts so all visitors see real-time totals
  if (db && document.getElementById("statTotalDownloads")) {
    const statsRef = doc(db, "stats", "downloads");
    const statusBadge = document.getElementById("statSyncBadge");

    onSnapshot(
      statsRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          const s = Number(data.setupExeCount) || 0;
          const p = Number(data.portableZipCount) || 0;
          writeLocalStats({ setupExeCount: s, portableZipCount: p });
          renderDownloadCounters(s, p);
        }
        if (statusBadge) {
          statusBadge.textContent = "Live Firebase Sync";
          statusBadge.classList.add("synced");
        }
      },
      () => {
        if (statusBadge) {
          statusBadge.textContent = "Browser Local Counter";
        }
      }
    );
  }

  // Track download & store CTA clicks + increment package counter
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
      let counterKey = null;

      if (href.includes("WirelessReceiverSetup.exe")) {
        item = "windows_setup_exe";
        counterKey = "setup";
      } else if (href.includes("WirelessReceiver-Portable.zip")) {
        item = "windows_portable_zip_direct";
        counterKey = "portable";
      } else if (href.includes("1FfXnG2RXob0UIlerBjoZ9GtfdWJ1LGSu")) {
        item = "windows_portable_zip_drive";
        counterKey = "portable";
      } else if (href.includes("app-release.apk")) {
        item = "android_apk_direct";
      } else if (href.includes("play.google.com")) {
        item = "google_play_store";
      }

      if (analytics) {
        logEvent(analytics, "download_click", {
          item_name: item,
          link_text: (link.textContent || "").trim().slice(0, 60)
        });
      }

      if (counterKey) {
        // Optimistic UI update + local persistence, synced atomically with Firestore
        const local = readLocalStats();
        if (counterKey === "setup") local.setupExeCount += 1;
        else local.portableZipCount += 1;
        writeLocalStats(local);
        renderDownloadCounters(local.setupExeCount, local.portableZipCount);

        incrementFirestoreCounter(counterKey);
      }
    });
  });

  // Track interactive feature showcase tab selections
  document.querySelectorAll(".showcase-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (!analytics) return;
      logEvent(analytics, "showcase_tab_view", {
        tab_name: tab.getAttribute("data-target") || "unknown"
      });
    });
  });
});
