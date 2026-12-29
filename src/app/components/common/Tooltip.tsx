"use client";

import { useEffect, useId, useRef, useState } from "react";

interface TooltipProps {
  children: React.ReactNode;
  text: string;
}

const Tooltip = ({ children, text }: TooltipProps) => {
  return (
    <div className="relative group">
      {children}
      <div className="absolute bottom-full left-1/2 z-10 mb-1 hidden w-full -translate-x-1/2 whitespace-normal break-words rounded bg-theme-text px-2 py-1 text-xs text-theme-contrast group-hover:block">
        {text}
      </div>
    </div>
  );
};

export default Tooltip;

export function InteractiveTooltip({ children, text }: TooltipProps) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const tooltip = useRef<HTMLSpanElement>(null);
  const touch = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open || !trigger.current || !tooltip.current) return;
    const button = trigger.current;
    const panel = tooltip.current;

    function position() {
      const anchor = button.getBoundingClientRect();
      const { width, height } = panel.getBoundingClientRect();
      const margin = 8;
      const left = anchor.left + (anchor.width - width) / 2;
      const top = anchor.top >= height + margin ? anchor.top - height : anchor.bottom;
      panel.style.left = `${Math.max(margin, Math.min(left, window.innerWidth - width - margin))}px`;
      panel.style.top = `${Math.max(margin, Math.min(top, window.innerHeight - height - margin))}px`;
    }

    function dismissOutside(event: PointerEvent) {
      if (!button.contains(event.target as Node) && !panel.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  return (
    <span
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !trigger.current?.matches(":focus-visible")) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-describedby={id}
        className="-my-2 -mx-1 px-1 py-2 underline decoration-dotted underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-theme-primary"
        onPointerDown={(event) => {
          touch.current = event.pointerType !== "mouse";
        }}
        onPointerCancel={() => { touch.current = false; }}
        onFocus={() => {
          if (!touch.current) setOpen(true);
        }}
        onBlur={() => setOpen(false)}
        onClick={(event) => {
          setOpen(event.detail > 0 && touch.current ? !open : true);
          touch.current = false;
        }}
      >
        {children}
      </button>
      <span
        ref={tooltip}
        id={id}
        role="tooltip"
        hidden={!open}
        className="fixed z-30 w-max max-w-[min(20rem,calc(100vw-1rem))] max-h-[calc(100vh-1rem)] overflow-auto break-words rounded border border-theme-border bg-theme-surface px-3 py-2 text-sm font-normal text-theme-text shadow-md"
      >
        {text}
      </span>
    </span>
  );
}
