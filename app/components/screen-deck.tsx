"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type ScreenView = {
  id: string;
  label: string;
  node: ReactNode;
};

export function ScreenDeck({
  kicker,
  title,
  views,
}: {
  kicker: string;
  title: string;
  views: ScreenView[];
}) {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const active = Math.min(index, Math.max(0, views.length - 1));

  useEffect(() => {
    indexRef.current = active;
    const panel = rootRef.current?.querySelector<HTMLElement>(
      "[data-screen-panel][data-active='true']"
    );
    if (!panel) return;
    panel.scrollTop = 0;
    for (const node of panel.querySelectorAll<HTMLElement>("*")) {
      if (node.scrollHeight > node.clientHeight + 1) node.scrollTop = 0;
    }
  }, [active]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let cooling = false;
    let edgeCarry = 0;

    const activePanel = () =>
      root.querySelector<HTMLElement>("[data-screen-panel][data-active='true']");

    const scrollParent = (panel: HTMLElement | null) => {
      if (!panel) return null;
      if (panel.scrollHeight > panel.clientHeight + 1) return panel;
      return (
        [...panel.querySelectorAll<HTMLElement>("*"), panel].find(
          (node) => node.scrollHeight > node.clientHeight + 1
        ) ?? null
      );
    };

    const atEdge = (direction: number) => {
      const scroller = scrollParent(activePanel());
      if (!scroller) return true;
      const top = scroller.scrollTop;
      const bottom = top + scroller.clientHeight;
      if (direction > 0) return bottom >= scroller.scrollHeight - 8;
      return top <= 8;
    };

    const go = (direction: number) => {
      if (cooling) return;
      const next = Math.min(
        views.length - 1,
        Math.max(0, indexRef.current + direction)
      );
      if (next === indexRef.current) return;
      cooling = true;
      edgeCarry = 0;
      indexRef.current = next;
      setIndex(next);
      window.setTimeout(() => {
        cooling = false;
      }, 480);
    };

    const onWheel = (event: WheelEvent) => {
      if (views.length < 2) return;
      if (Math.abs(event.deltaY) < 12) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const direction = event.deltaY > 0 ? 1 : -1;
      if (!atEdge(direction)) {
        edgeCarry = 0;
        return;
      }

      // Require a little extra wheel at the edge so trackpads don't skip
      // the last rows of a long panel on the same gesture that reaches it.
      edgeCarry += event.deltaY;
      if (Math.abs(edgeCarry) < 48) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      go(direction);
    };

    let startY = 0;
    let tracking = false;
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      tracking = true;
      startY = event.clientY;
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!tracking) return;
      tracking = false;
      const delta = startY - event.clientY;
      if (Math.abs(delta) < 48) return;
      const direction = delta > 0 ? 1 : -1;
      if (!atEdge(direction)) return;
      go(direction);
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointerup", onPointerUp);
    return () => {
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointerup", onPointerUp);
    };
  }, [views.length]);

  return (
    <div ref={rootRef} className="flex h-full min-h-0 flex-col">
      <header className="flex shrink-0 flex-wrap items-end justify-between gap-x-6 gap-y-3 pb-4">
        <div>
          <p className="cyber-text text-sm">// {kicker}</p>
          <h1 className="text-2xl text-term-fg sm:text-3xl">{title}</h1>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {views.map((view, viewIndex) => (
            <button
              key={view.id}
              type="button"
              aria-current={viewIndex === active ? "true" : undefined}
              onClick={() => {
                indexRef.current = viewIndex;
                setIndex(viewIndex);
              }}
              className={
                viewIndex === active
                  ? "text-term-accent underline decoration-term-accent underline-offset-4"
                  : "text-term-muted transition hover:text-term-fg"
              }
            >
              {view.label}
            </button>
          ))}
        </div>
      </header>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {views.map((view, viewIndex) => (
          <div
            key={view.id}
            data-screen-panel
            data-active={viewIndex === active ? "true" : "false"}
            aria-hidden={viewIndex !== active}
            inert={viewIndex !== active}
            className="absolute inset-0 overflow-y-auto overscroll-y-contain transition duration-500 ease-out"
            style={{
              opacity: viewIndex === active ? 1 : 0,
              transform:
                viewIndex === active
                  ? "translateY(0)"
                  : `translateY(${viewIndex > active ? 28 : -28}px)`,
              pointerEvents: viewIndex === active ? "auto" : "none",
            }}
          >
            {view.node}
          </div>
        ))}
      </div>
    </div>
  );
}
