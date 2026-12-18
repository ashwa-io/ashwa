"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

import { useSlide } from "@/lib/use-slide";
import { cn } from "@/lib/utils";

/**
 * Accessible tabs. Panels are rendered on the server and passed in as nodes,
 * so switching tabs ships no extra content code to the browser.
 */
export function Tabs({
  items,
  label,
}: {
  items: { label: string; panel: ReactNode }[];
  label: string;
}) {
  const [index, setIndex] = useState(0);
  // The first panel is already on the page: only later ones animate in.
  const [moved, setMoved] = useState(false);
  const id = useId();
  const [list, pill] = useSlide<HTMLDivElement>(`[data-tab="${index}"]`);

  const select = (i: number) => {
    setIndex(i);
    setMoved(true);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + items.length) % items.length;
    select(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div>
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="relative flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]"
      >
        {pill ? (
          <span
            aria-hidden="true"
            style={{ width: pill.width, translate: `${pill.left}px` }}
            className="absolute left-0 top-0 h-11 rounded-full bg-foreground transition-[translate,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
        ) : null}
        {items.map((item, i) => (
          <button
            key={item.label}
            id={`${id}-tab-${i}`}
            data-tab={i}
            role="tab"
            type="button"
            aria-selected={i === index}
            aria-controls={`${id}-panel`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => select(i)}
            className={cn(
              "relative min-h-11 shrink-0 rounded-full px-5 text-[0.95rem] font-medium transition-colors",
              i === index ? "text-background" : "text-foreground hover:bg-foreground/5",
              // Before the marker is measured, the selected tab carries its own fill.
              i === index && !pill && "bg-foreground",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} className="mt-8">
        <div
          key={index}
          className={cn(
            moved &&
              "animate-in fade-in-0 slide-in-from-bottom-3 duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          )}
        >
          {items[index].panel}
        </div>
      </div>
    </div>
  );
}
