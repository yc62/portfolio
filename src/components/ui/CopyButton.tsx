"use client";

import { useEffect, useState } from "react";
import { button, solid } from "./Links";

const MESSAGE_MS = 2500;

type CopyState = "idle" | "copied" | "failed";
const messages: Record<CopyState, string> = {
  idle: "",
  copied: "Email address copied.",
  failed: "Your browser blocked copying. Select the address above instead.",
};

export function CopyButton({ text, children }: { text: string; children: string }) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const timer = setTimeout(() => setState("idle"), MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={`${button} ${solid}`}
      >
        {/* Both labels share one cell, so the button never changes width. */}
        <span className="grid text-center">
          <span className={`col-start-1 row-start-1 ${state === "copied" ? "opacity-0" : ""}`}>{children}</span>
          <span aria-hidden className={`col-start-1 row-start-1 ${state === "copied" ? "" : "invisible"}`}>
            Copied
          </span>
        </span>
      </button>
      <p role="status" className={state === "failed" ? "order-last basis-full" : "sr-only"}>
        {messages[state]}
      </p>
    </>
  );
}
