"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "./language";

const styleProps = [
  "height",
  "display",
  "flexDirection",
  "minHeight",
  "justifyContent",
  "alignItems",
  "flex",
  "flexShrink",
  "alignSelf",
  "overflow",
  "position",
  "opacity",
  "transform",
  "transformOrigin",
  "pointerEvents",
  "width",
  "left",
  "top",
  "right",
  "zIndex",
  "transition",
  "marginBottom",
] as const;

function elementChildren(node: HTMLElement) {
  return [...node.children].filter(
    (child): child is HTMLElement => child instanceof HTMLElement
  );
}

function outerHeight(element: HTMLElement) {
  const style = getComputedStyle(element);
  return (
    element.offsetHeight +
    parseFloat(style.marginTop) +
    parseFloat(style.marginBottom)
  );
}

const MIN_SCALE = 0.72;
const PROSE_MIN_SCALE = 0.92;

function isProseHost(node: HTMLElement) {
  return (
    node.tagName === "ARTICLE" ||
    node.classList.contains("prose") ||
    Boolean(node.querySelector(":scope > .prose"))
  );
}

function isHeading(node: HTMLElement) {
  return /^H[1-6]$/.test(node.tagName);
}

function units(node: HTMLElement, available: number): HTMLElement[] {
  const kids = elementChildren(node).filter(
    (child) => child.tagName !== "SCRIPT" && outerHeight(child) > 0
  );
  const height = outerHeight(node);

  // Long prose must page by child blocks; keeping the whole article intact
  // leaves a blank title page and crushes body text with scale.
  if (isProseHost(node) && kids.length >= 2 && height > available * 1.02) {
    return kids;
  }

  // App landings / sectioned pages stay one block per top-level section.
  // Screenshot/hero height is capped in CSS; leftover overflow uses mild scale.
  return [node];
}

function pack(blocks: HTMLElement[], available: number) {
  const groups: HTMLElement[][] = [];
  let current: HTMLElement[] = [];
  let used = 0;

  for (const block of blocks) {
    const height = Math.min(outerHeight(block), available);
    if (current.length > 0 && used + height > available) {
      // Keep a trailing heading with the next page instead of orphaning it.
      if (current.length > 1 && isHeading(current[current.length - 1])) {
        const heading = current.pop()!;
        groups.push(current);
        current = [heading];
        used = Math.min(outerHeight(heading), available);
      } else {
        groups.push(current);
        current = [];
        used = 0;
      }
      if (current.length > 0 && used + height > available) {
        groups.push(current);
        current = [];
        used = 0;
      }
      current.push(block);
      used += height;
    } else {
      current.push(block);
      used += height;
    }
  }

  if (current.length > 0) groups.push(current);
  return groups;
}

export function PagedStage({ children }: { children: ReactNode }) {
  const { language, t } = useLanguage();
  const frameRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const groupsRef = useRef<HTMLElement[][]>([]);
  const scalesRef = useRef(new Map<HTMLElement, number>());
  const pageRef = useRef(0);
  const pagesRef = useRef(1);
  const touchedRef = useRef(new Set<HTMLElement>());
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const show = (index: number) => {
    groupsRef.current.forEach((group, groupIndex) => {
      const active = groupIndex === index;
      for (const block of group) {
        const scale = scalesRef.current.get(block) ?? 1;
        const shift = active ? "translateY(0)" : "translateY(16px)";
        block.style.opacity = active ? "1" : "0";
        block.style.transform = `${shift} scale(${scale})`;
        block.style.position = active ? "relative" : "absolute";
        block.style.pointerEvents = active ? "auto" : "none";
        block.style.zIndex = active ? "1" : "0";
        block.style.marginBottom =
          active && scale < 1 ? `${block.offsetHeight * (scale - 1)}px` : "";
        block.inert = !active;
        if (active) block.removeAttribute("aria-hidden");
        else block.setAttribute("aria-hidden", "true");
      }
    });
  };

  useEffect(() => {
    const frame = frameRef.current;
    const sheet = sheetRef.current;
    if (!frame || !sheet) return;
    let frameId = 0;

    const clearInline = () => {
      for (const element of touchedRef.current) {
        for (const prop of styleProps) element.style[prop] = "";
        element.removeAttribute("aria-hidden");
        element.inert = false;
      }
      touchedRef.current.clear();
      groupsRef.current = [];
      scalesRef.current.clear();
    };

    const touch = (element: HTMLElement) => {
      touchedRef.current.add(element);
    };

    const publish = (count: number) => {
      const next = Math.min(pageRef.current, Math.max(0, count - 1));
      pageRef.current = next;
      pagesRef.current = count;
      setPage(next);
      setPages(count);
    };

    const measure = () => {
      clearInline();
      const root = sheet.firstElementChild;
      if (!(root instanceof HTMLElement)) return;
      const frameHeight = sheet.clientHeight;
      if (frameHeight < 40) return;
      if (root.scrollHeight <= frameHeight + 48) {
        publish(1);
        return;
      }

      const header = elementChildren(root).find(
        (child) => child.tagName === "HEADER"
      );
      const siblings = elementChildren(root).filter(
        (child) =>
          child !== header &&
          child.tagName !== "SCRIPT" &&
          outerHeight(child) > 0
      );
      const host = siblings.length === 1 ? siblings[0] : root;
      const prosePaging = isProseHost(host);

      root.style.height = "100%";
      root.style.minHeight = "0";
      root.style.display = "flex";
      root.style.flexDirection = "column";
      touch(root);
      if (header) {
        header.style.flexShrink = "0";
        touch(header);
      }
      host.style.position = "relative";
      host.style.overflow = "hidden";
      host.style.display = "flex";
      host.style.flexDirection = "column";
      host.style.justifyContent = "flex-start";
      host.style.minHeight = "0";
      touch(host);
      if (host !== root) {
        host.style.flex = "1";
      }

      const available = Math.max(120, host.clientHeight);
      const blocks = (
        host === root ? siblings : elementChildren(host)
      ).flatMap((block) => units(block, available));

      if (blocks.length === 0) {
        clearInline();
        publish(1);
        return;
      }

      const floor = prosePaging ? PROSE_MIN_SCALE : MIN_SCALE;
      const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      for (const block of blocks) {
        const height = outerHeight(block);
        scalesRef.current.set(
          block,
          height > available ? Math.max(floor, (available - 8) / height) : 1
        );
        block.style.transition = motion
          ? "none"
          : "opacity 420ms ease, transform 420ms ease";
        block.style.transformOrigin = "center top";
        block.style.alignSelf = "stretch";
        block.style.width = "100%";
        block.style.flex = "0 0 auto";
        touch(block);
      }

      const groups = pack(blocks, available);
      // Keep the clipped host even for a single page so oversized content
      // still scales instead of overflowing with nowhere to scroll.
      groupsRef.current = groups.length > 0 ? groups : [blocks];
      publish(groupsRef.current.length);
      show(pageRef.current);
    };

    const schedule = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(measure);
    };

    schedule();
    const observer = new ResizeObserver(schedule);
    observer.observe(frame);
    observer.observe(sheet);
    const images = [...sheet.querySelectorAll("img")];
    for (const image of images) {
      if (!image.complete) image.addEventListener("load", schedule, { once: true });
    }

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      for (const image of images) image.removeEventListener("load", schedule);
      clearInline();
    };
  }, [children, language]);

  useEffect(() => {
    show(page);
  }, [page]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let cooling = false;

    const go = (direction: number) => {
      if (cooling || pagesRef.current < 2) return;
      const next = Math.min(
        pagesRef.current - 1,
        Math.max(0, pageRef.current + direction)
      );
      if (next === pageRef.current) return;
      cooling = true;
      pageRef.current = next;
      setPage(next);
      window.setTimeout(() => {
        cooling = false;
      }, 360);
    };

    const onWheel = (event: WheelEvent) => {
      if (pagesRef.current < 2) return;
      if (Math.abs(event.deltaY) < 12) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      event.preventDefault();
      go(event.deltaY > 0 ? 1 : -1);
    };

    const onKey = (event: KeyboardEvent) => {
      if (pagesRef.current < 2) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        go(1);
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        go(-1);
      }
    };

    let startY = 0;
    let tracking = false;
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || pagesRef.current < 2) return;
      tracking = true;
      startY = event.clientY;
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!tracking) return;
      tracking = false;
      const delta = startY - event.clientY;
      if (Math.abs(delta) < 48) return;
      go(delta > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("keydown", onKey);
    frame.addEventListener("pointerdown", onPointerDown);
    frame.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("keydown", onKey);
      frame.removeEventListener("pointerdown", onPointerDown);
      frame.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const goTo = (next: number) => {
    const clamped = Math.min(pagesRef.current - 1, Math.max(0, next));
    pageRef.current = clamped;
    setPage(clamped);
  };

  return (
    <div ref={frameRef} className="flex h-full min-h-0 flex-col">
      <div ref={sheetRef} className="min-h-0 flex-1 overflow-hidden">
        {children}
      </div>
      {pages > 1 ? (
        <div className="flex shrink-0 items-center justify-end gap-4 pt-3 text-sm">
          <button
            type="button"
            onClick={() => goTo(page - 1)}
            disabled={page === 0}
            className="text-term-muted transition hover:text-term-fg disabled:opacity-30"
          >
            {t.landing.previous}
          </button>
          <span className="tabular-nums text-term-faint">
            {page + 1} / {pages}
          </span>
          <button
            type="button"
            onClick={() => goTo(page + 1)}
            disabled={page === pages - 1}
            className="text-term-accent transition hover:underline disabled:opacity-30"
          >
            {t.landing.next}
          </button>
        </div>
      ) : null}
    </div>
  );
}
