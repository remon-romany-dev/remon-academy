"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

let rememberedHash = "";
let pendingPath = "";
let pendingHash = "";
let applying = false;

function currentHashId() {
  return decodeURIComponent(window.location.hash.replace(/^#/, ""));
}

function isShown(node: HTMLElement) {
  let current: HTMLElement | null = node;
  while (current) {
    if (getComputedStyle(current).display === "none") {
      return false;
    }
    current = current.parentElement;
  }
  return true;
}

function visibleById(id: string) {
  if (!id) {
    return null;
  }
  const nodes = document.querySelectorAll(`#${CSS.escape(id)}`);
  for (const node of nodes) {
    if (node instanceof HTMLElement && node.getClientRects().length > 0 && isShown(node)) {
      return node;
    }
  }
  for (const node of nodes) {
    if (node instanceof HTMLElement && isShown(node)) {
      return node;
    }
  }
  return null;
}

function pageUrl(hash = "") {
  const { pathname, search } = window.location;
  return `${pathname}${search}${hash}`;
}

function forceHash(id: string) {
  const hash = `#${id}`;
  if (window.location.hash === hash) {
    history.replaceState(history.state, "", pageUrl());
  }
  window.location.hash = hash;
}

function shouldScroll(target: HTMLElement) {
  const top = target.getBoundingClientRect().top;
  return top < 72 || top > 220;
}

function activateHashTarget() {
  if (applying) {
    return false;
  }
  const urlId = currentHashId();
  if (urlId) {
    rememberedHash = urlId;
  }
  const id = urlId || rememberedHash;
  if (!id) {
    return false;
  }
  const target = visibleById(id);
  if (!target) {
    return false;
  }

  applying = true;
  try {
    if (!urlId) {
      history.replaceState(history.state, "", pageUrl(`#${id}`));
    }
    if (!target.matches(":target")) {
      forceHash(id);
    }
    if (shouldScroll(target)) {
      target.scrollIntoView({ block: "start" });
    }
    return target.matches(":target");
  } finally {
    applying = false;
  }
}

function scheduleHashActivation() {
  activateHashTarget();
  return [50, 160, 400, 900, 1800, 2800, 4500, 7000, 10000, 15000].map((delay) => window.setTimeout(activateHashTarget, delay));
}

export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const urlId = currentHashId();
    if (urlId) {
      rememberedHash = urlId;
      pendingHash = urlId;
      pendingPath = window.location.pathname;
    } else if (pendingHash && pendingPath === window.location.pathname) {
      rememberedHash = pendingHash;
    } else if (rememberedHash && !document.getElementById(rememberedHash)) {
      rememberedHash = "";
      pendingHash = "";
      pendingPath = "";
    }

    const timers = scheduleHashActivation();
    let frame = 0;
    const observer = new MutationObserver(() => {
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const id = currentHashId() || rememberedHash;
        if (!id) {
          return;
        }
        const target = visibleById(id);
        if (!target || !currentHashId() || !target.matches(":target")) {
          activateHashTarget();
        }
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const stop = window.setTimeout(() => observer.disconnect(), 16000);

    const onHashChange = () => {
      const id = currentHashId();
      if (id) {
        rememberedHash = id;
      }
      activateHashTarget();
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") {
        return;
      }
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) {
        return;
      }
      if (!url.hash) {
        rememberedHash = "";
        pendingHash = "";
        pendingPath = "";
        return;
      }
      rememberedHash = decodeURIComponent(url.hash.replace(/^#/, ""));
      pendingHash = rememberedHash;
      pendingPath = url.pathname;
      window.setTimeout(() => {
        scheduleHashActivation();
      }, 0);
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    document.addEventListener("click", onClick);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(stop);
      observer.disconnect();
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
      document.removeEventListener("click", onClick);
    };
  }, [pathname]);

  return null;
}
