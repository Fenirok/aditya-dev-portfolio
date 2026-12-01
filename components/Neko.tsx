"use client";

import { useEffect } from "react";

/**
 * A little pixel robot-cat ("robot" breed) that chases the cursor (neko-ts, MIT).
 * - Click it to put it to sleep / wake it up.
 * - Respects prefers-reduced-motion (neko-ts skips creating itself).
 */
export default function Neko() {
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    // Dynamic import: neko-ts touches window/document, keep it out of SSR.
    // Only the robot sheet is imported, so the other breeds stay out of the bundle.
    Promise.all([import("neko-ts"), import("neko-ts/breeds/robot")]).then(
      ([{ Neko, NekoSizeVariations }, { robot }]) => {
        if (cancelled) return;

        const neko = new Neko({
          nekoSize: NekoSizeVariations.SMALL,
          speed: 12,
          breed: robot,
          origin: { x: window.innerWidth - 60, y: window.innerHeight - 60 },
        });

        const el = document.getElementById("neko-0");
        if (!el) return; // reduced motion, or another instance already exists

        // Sit above the nav (z-11) but below the loader overlay (z-99).
        el.style.zIndex = "50";
        el.style.cursor = "pointer";
        el.style.pointerEvents = "auto";
        el.title = "zzz? click me";
        const onClick = () => (neko.isAwake ? neko.sleep() : neko.wake());
        el.addEventListener("click", onClick);

        cleanup = () => {
          el.removeEventListener("click", onClick);
          neko.sleep(); // aborts its mousemove/touchmove listeners
          neko.destroy(); // removes the element and clears its interval
        };
      },
    );

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
