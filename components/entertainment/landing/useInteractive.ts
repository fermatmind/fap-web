"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

// Native links and forms must not navigate before their answer handlers attach.
export function useInteractive() {
  return useSyncExternalStore(subscribe, client, server);
}
