"use client";

import { useSyncExternalStore } from "react";

/* The current year, never earlier than 2027. It is read in the visitor's browser,
   so it moves on by itself each January without anyone editing the site. */
const FIRST = 2027;
const subscribe = () => () => {};

export function Year() {
  return <>{useSyncExternalStore(subscribe, () => Math.max(FIRST, new Date().getFullYear()), () => FIRST)}</>;
}
