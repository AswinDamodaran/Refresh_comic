"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Spin } from "@theme-toggles/react";
import "@theme-toggles/react/styles/spin.css";

const emptySubscribe = () => () => { };

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // Clean client-only detection: false on server, true on client
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-9 w-24 rounded-lg border border-neutral-200 dark:border-neutral-800"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    // <button
    //   type="button"
    //   onClick={() => setTheme(isDark ? "light" : "dark")}
    //   className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm dark:border-neutral-700"
    // >
    //   {isDark ? "Light mode" : "Dark mode"}
    // </button>
    <>
      <Spin
        toggled={isDark}
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className="text-xl text-neutral-800 dark:text-neutral-200"
      />
    </>
  );
}