"use client";

import { useEffect } from "react";

/**
 * Ignora gli errori "Could not establish connection" generati dalle estensioni
 * del browser, che altrimenti finirebbero nell'overlay degli errori di Next.js.
 */
export function ExtensionErrorGuard() {
  useEffect(() => {
    const handler = (event: PromiseRejectionEvent) => {
      if (
        event.reason &&
        typeof event.reason.message === "string" &&
        event.reason.message.includes("Could not establish connection")
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener("unhandledrejection", handler);
    return () => window.removeEventListener("unhandledrejection", handler);
  }, []);

  return null;
}
