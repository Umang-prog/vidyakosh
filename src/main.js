import { initSanctuaryApp } from "./sanctuary/app.js";

function boot() {
  initSanctuaryApp();
  if ("serviceWorker" in navigator && !location.protocol.startsWith("capacitor")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
