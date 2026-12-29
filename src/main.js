import { DISCIPLINES, THINKER_NODES } from "./corpus-data.js";
import { createCinemaAtlas } from "./atlas/stage.js";
import { createEditorialController } from "./overlay/editorial.js";

function boot() {
  const viewport = document.getElementById("atlas-viewport");
  let editorial = null;

  const atlas = createCinemaAtlas({
    container: viewport,
    disciplines: DISCIPLINES,
    thinkers: THINKER_NODES,
    onSelectSector: id => {
      if (editorial) editorial.syncSelection(id);
    },
    onOpenEditorial: id => {
      if (editorial) editorial.openEditorial(id);
    },
    onQualityChange: (mode, auto) => {
      if (editorial) editorial.syncQualityBadge(mode, auto);
    },
    onTelemetryUpdate: info => {
      if (editorial) editorial.syncTelemetry(info);
    }
  });

  editorial = createEditorialController({
    atlas,
    disciplines: DISCIPLINES,
    thinkers: THINKER_NODES
  });

  editorial.syncQualityBadge(atlas.getQuality(), false);

  // Register offline Service Worker cleanly
  if ("serviceWorker" in navigator && !location.protocol.startsWith("capacitor")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
