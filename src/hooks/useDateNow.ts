"use client";

import { useSyncExternalStore } from "react";
import { getDateNow } from "@/utils/date";

const dateNow = typeof window === "undefined" ? undefined : getDateNow();

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return dateNow;
}

function getServerSnapshot() {
  return undefined;
}

export function useDateNow() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
