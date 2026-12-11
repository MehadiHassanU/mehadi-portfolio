"use client";

import { useSyncExternalStore } from "react";

function subscribeToFinePointer(onChange: () => void) {
  const query = window.matchMedia("(pointer: fine)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function isFinePointer() {
  return window.matchMedia("(pointer: fine)").matches;
}

/**
 * True only on devices with a precise pointer (mouse/trackpad).
 * Server snapshot is false, so touch rendering never flashes the
 * desktop-only affordances this gates.
 */
export function useFinePointer() {
  return useSyncExternalStore(subscribeToFinePointer, isFinePointer, () => false);
}
