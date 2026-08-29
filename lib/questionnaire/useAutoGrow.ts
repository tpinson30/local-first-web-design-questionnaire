import { useLayoutEffect, useRef } from "react";

/** Auto-grows a textarea to fit its content, matching the original's grow(). */
export function useAutoGrow<T extends HTMLTextAreaElement>(value: string) {
  const ref = useRef<T | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.max(52, el.scrollHeight + 2) + "px";
  }, [value]);

  return ref;
}
