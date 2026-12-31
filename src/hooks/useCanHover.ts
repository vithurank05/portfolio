
import {
  useSyncExternalStore,
} from "react";

// ==================================================
// Pointer capability query
// ==================================================

const HOVER_QUERY =
  "(hover: hover) and (pointer: fine)";

// ==================================================
// Subscribe to capability changes
// ==================================================

function subscribe(
  onStoreChange: () => void,
): () => void {
  const mediaQuery =
    window.matchMedia(HOVER_QUERY);

  mediaQuery.addEventListener(
    "change",
    onStoreChange,
  );

  return () => {
    mediaQuery.removeEventListener(
      "change",
      onStoreChange,
    );
  };
}

// ==================================================
// Retrieve current capability
// ==================================================

function getSnapshot(): boolean {
  return window.matchMedia(
    HOVER_QUERY,
  ).matches;
}

// ==================================================
// Server-safe fallback
// ==================================================

function getServerSnapshot(): boolean {
  return false;
}

// ==================================================
// Public hook
// ==================================================

export function useCanHover(): boolean {
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
}
