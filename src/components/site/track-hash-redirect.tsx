"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { tracks } from "@/content/site";

export function TrackHashRedirect() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname !== "/courses") {
      return;
    }
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    const match = /^list-f-(.+)$/.exec(id);
    const track = tracks.find((item) => item.id === match?.[1]);
    if (!track || searchParams.get("track") === track.id) {
      return;
    }
    router.replace(`/courses?track=${track.id}`);
  }, [pathname, router, searchParams]);

  return null;
}
