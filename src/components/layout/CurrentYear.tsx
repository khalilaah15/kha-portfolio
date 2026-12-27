"use client";

import { useSyncExternalStore } from "react";

// The year does not need live updates, so there is nothing to subscribe to.
const subscribe = () => () => {};

/**
 * The server and the first browser render both use `buildYear`, so they
 * match. React then switches to the visitor's current year.
 */
export function CurrentYear({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );

  return year;
}
