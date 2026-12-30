"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

let rememberedHash = "";

function currentHashId() {
  return decodeURIComponent(window.location.hash.replace(/^#/, ""));
}

function visibleById(id: string) {
  const nodes = document.querySelectorAll(`#${CSS.escape(id)}`);
  for (const node of nodes) {
    if (node instanceof HTMLElement && node.getClientRects().length > 0) {
      return node;
    }
  }
  const fallback = document.getElementById(id);
  return fallback instanceof HTMLElement ? fallback : null;
}

function restoreHashIfNeeded() {
  const id = currentHashId();
  if (id) {
    rememberedHash = id;
    return id;
  }
  if (!rememberedHash || !visibleById(rememberedHash)) {
    rememberedHash = "";
    return "";
  }
  const { pathname, search } = window.location;
  history.replaceState(null, "", `${pathname}${search}#${rememberedHash}`);
  return rememberedHash;
}

function activateHashTarget() {
  const id = restoreHashIfNeeded();
  if (!id) {
    return false;
  }
  const target = visibleById(id);
  if (!target) {
    return false;
  }
  if (!target.matches(":target")) {
    const hash = window.location.hash || `#${id}`;
    const { pathname, search } = window.location;
    history.replaceState(null, "", `${pathname}${search}`);
    window.location.hash = hash;
  }
  target.scrollIntoView({ block: "start" });
  return target.matches(":target") || target.getClientRects().length > 0;
}

function scheduleHashActivation() {
  activateHashTarget();
  return [80, 240, 600, 1200, 2400].map((delay) => window.setTimeout(activateHashTarget, delay));
}

export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    rememberedHash = currentHashId();

    const timers = scheduleHashActivation();
    const observer = new MutationObserver(() => {
      activateHashTarget();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const stop = window.setTimeout(() => observer.disconnect(), 4000);

    const onHashChange = () => {
      rememberedHash = currentHashId();
      activateHashTarget();
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") {
        return;
      }
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || !url.hash) {
        return;
      }
      rememberedHash = decodeURIComponent(url.hash.replace(/^#/, ""));
      scheduleHashActivation();
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    document.addEventListener("click", onClick);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(stop);
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
      document.removeEventListener("click", onClick);
    };
  }, [pathname]);

  return null;
}
