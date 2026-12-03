"use client";

import { useEffect, useState } from "react";

/**
 * True on devices with a real mouse (hover and a fine pointer). Starts false, so the server render and the
 * first browser render match; touch screens never turn it on.
 */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}
