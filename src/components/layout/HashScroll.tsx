"use client";

import { useEffect } from "react";

/**
 * Keeps deep links accurate after web fonts load.
 *
 * The browser performs the initial hash jump before the variable fonts swap
 * in, so long reading pages (the skill detail pages) can grow by more than a
 * viewport after the jump and leave the targeted subsection far below the
 * fold. This corrector scrolls the targeted element into view once more after
 * the fonts are ready. It only runs on full page loads with a hash and never
 * fights the user: it acts at most twice, before fonts settle.
 */
export function HashScroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash === "#") {
      return;
    }
    const id = window.decodeURIComponent(hash.slice(1));
    const target = document.getElementById(id);
    if (!target) {
      return;
    }
    const scrollToTarget = () => target.scrollIntoView({ block: "start" });
    scrollToTarget();
    document.fonts?.ready.then(scrollToTarget);
  }, []);
  return null;
}
