import { useEffect, useRef, useState } from "react";

/**
 * Where a sliding marker should sit: the position of the child matching `selector`,
 * measured from the left of the container the ref is on. Null until measured, or when nothing matches.
 */
export function useSlide<T extends HTMLElement>(selector: string) {
  const ref = useRef<T>(null);
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const measure = () => {
      const el = host.querySelector<HTMLElement>(selector);
      if (!el) return setBox(null);
      const a = host.getBoundingClientRect();
      const b = el.getBoundingClientRect();
      setBox({ left: b.left - a.left + host.scrollLeft, width: b.width });
    };
    measure();
    // Widths change when the web font swaps in and when the window resizes.
    const sizes = new ResizeObserver(measure);
    sizes.observe(host);
    document.fonts?.ready.then(measure);
    return () => sizes.disconnect();
  }, [selector]);

  return [ref, box] as const;
}
