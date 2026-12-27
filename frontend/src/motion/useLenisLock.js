import { useEffect } from "react";
import { getLenis } from "@/motion/SmoothScroll";

export function useLenisLock(open) {
  useEffect(() => {
    if (!open) return undefined;
    getLenis()?.stop();
    return () => { getLenis()?.start(); };
  }, [open]);
}
