"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { WaveLoader } from "./WaveLoader";

const MIN_VISIBLE_MS = 420;
const EXIT_MS = 300;
const FAILSAFE_MS = 6000;

export function RouteLoadingScreen() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const visibleRef = useRef(false);
  const startedAt = useRef(0);
  const lastPath = useRef(pathname);
  const hideTimer = useRef<number | undefined>(undefined);
  const exitTimer = useRef<number | undefined>(undefined);
  const failsafeTimer = useRef<number | undefined>(undefined);

  const beginExit = useCallback(() => {
    window.clearTimeout(failsafeTimer.current);
    setExiting(true);
    exitTimer.current = window.setTimeout(() => {
      visibleRef.current = false;
      setVisible(false);
      setExiting(false);
    }, EXIT_MS);
  }, []);

  const begin = useCallback(() => {
    window.clearTimeout(hideTimer.current);
    window.clearTimeout(exitTimer.current);
    window.clearTimeout(failsafeTimer.current);
    visibleRef.current = true;
    startedAt.current = Date.now();
    setExiting(false);
    setVisible(true);
    failsafeTimer.current = window.setTimeout(beginExit, FAILSAFE_MS);
  }, [beginExit]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!anchor || anchor.getAttribute("target") === "_blank" || anchor.hasAttribute("download")) return;
      const href = anchor.getAttribute("href") || "";
      if (!href || href.startsWith("#")) return;
      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      begin();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [begin]);

  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (!visibleRef.current) return;
    const remaining = Math.min(MIN_VISIBLE_MS, Math.max(0, MIN_VISIBLE_MS - (Date.now() - startedAt.current)));
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(beginExit, remaining);
  }, [pathname, beginExit]);

  useEffect(() => {
    return () => {
      window.clearTimeout(hideTimer.current);
      window.clearTimeout(exitTimer.current);
      window.clearTimeout(failsafeTimer.current);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`transition-opacity duration-300 ${exiting ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
      <WaveLoader variant="screen" />
    </div>
  );
}
