"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { personalProjects } from "../projects/project-data";
import { useLanguage } from "./language";
import { socials } from "./social-marks";
import "./app-galaxy.css";

type Vec = { x: number; y: number; z: number };

const appIcons: Record<string, string> = {
  "/refill": "/projects/icons/refill.png",
  "/flashcardquest": "/projects/icons/jlpt-flashcard-quest.png",
  "/ProgressClock": "/projects/icons/progress-clock.png",
  "/Metronome": "/projects/icons/metronome-glow.png",
  "/Anomalor": "/projects/icons/anomalor.png",
  "/Cyberbolt": "/projects/icons/cyber-bolt.png",
};

type Planet = {
  key: string;
  name: string;
  href: string;
  external: boolean;
  image?: string;
  mark?: string;
};

const appPlanets: Planet[] = personalProjects.map((project) => ({
  key: project.url,
  name: (project.title.split(" - ")[0] ?? project.title).split(":")[0].trim(),
  href: project.url,
  external: !project.url.startsWith("/"),
  image: appIcons[project.url] ?? project.thumbnail,
}));

const socialPlanets: Planet[] = socials.map((item) => ({
  key: item.label,
  name: item.label,
  href: item.href,
  external: true,
  mark: item.path,
}));

const planets: Planet[] = [];
{
  let appIndex = 0;
  let socialIndex = 0;
  const total = appPlanets.length + socialPlanets.length;
  for (let i = 0; i < total; i++) {
    const appsLeft = appPlanets.length - appIndex;
    const socialsLeft = socialPlanets.length - socialIndex;
    const takeApp =
      socialsLeft === 0 ||
      (appsLeft > 0 && appIndex / appPlanets.length <= socialIndex / socialPlanets.length);
    if (takeApp) planets.push(appPlanets[appIndex++]!);
    else planets.push(socialPlanets[socialIndex++]!);
  }
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

function sphere(count: number, turn = 0): Vec[] {
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - ((i + 0.5) / count) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = i * GOLDEN + turn;
    return {
      x: Math.cos(theta) * ring,
      y,
      z: Math.sin(theta) * ring,
    };
  });
}

const dots = sphere(5200);
const placed = dots.map(() => ({ x: 0, y: 0, z: 0 }));
const iconPoints = planets.map((_, index) => {
  const theta = (index / planets.length) * Math.PI * 2 - Math.PI / 2;
  return { x: Math.cos(theta), y: 0, z: Math.sin(theta) };
});

function rotate(p: Vec, yaw: number, pitch: number): Vec {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  return {
    x: x1,
    y: p.y * cosP - z1 * sinP,
    z: p.y * sinP + z1 * cosP,
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function AppGalaxy() {
  const { t } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iconRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const drag = useRef({ moved: false });

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!stage || !canvas || !context) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = context;
    let frame = 0;
    let running = false;
    let visible = true;
    let iconSize = 68;

    const motion = {
      yaw: 0.2,
      pitch: 0.22,
      yawVel: 0,
      pitchVel: 0,
      dragging: false,
      pointerId: -1,
      originX: 0,
      originY: 0,
      lastX: 0,
      lastY: 0,
      pointer: null as { x: number; y: number; hot: number } | null,
      fg: "#152033",
      accent: "#0891b2",
      width: 0,
      height: 0,
    };

    const readColors = () => {
      const style = getComputedStyle(document.documentElement);
      motion.fg = style.getPropertyValue("--fg").trim() || motion.fg;
      motion.accent = style.getPropertyValue("--accent").trim() || motion.accent;
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      motion.width = rect.width;
      motion.height = rect.height;
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      iconSize = clamp(Math.min(rect.width, rect.height) * 0.115, 52, 98);
      const offset = iconSize / 2;
      for (const icon of iconRefs.current) {
        if (!icon) continue;
        icon.style.width = `${iconSize}px`;
        icon.style.height = `${iconSize}px`;
        icon.style.marginLeft = `${-offset}px`;
        icon.style.marginTop = `${-offset}px`;
      }
    };

    const layout = () => {
      const pad = iconSize * 1.05;
      const orbit = Math.max(
        96,
        Math.min(motion.width / 2 - pad, motion.height / 2 - pad)
      );
      return { orbit, planet: orbit * 0.9 };
    };

    const draw = () => {
      const { width, height, yaw, pitch, pointer, accent } = motion;
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const { planet } = layout();
      const reach = 72;
      for (let index = 0; index < dots.length; index++) {
        const point = rotate(dots[index]!, yaw, pitch);
        const dot = placed[index]!;
        dot.x = cx + point.x * planet;
        dot.y = cy + point.y * planet;
        dot.z = point.z;
        if (pointer && pointer.hot > 0.02) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const dist = Math.hypot(dx, dy) || 1;
          const push = Math.exp(-(dist * dist) / (2 * reach * reach)) * 14 * pointer.hot;
          dot.x += (dx / dist) * push;
          dot.y += (dy / dist) * push;
        }
      }
      placed.sort((a, b) => a.z - b.z);
      ctx.fillStyle = accent;
      for (const dot of placed) {
        const depth = (dot.z + 1) / 2;
        const size = Math.max(1.05, planet * 0.0085) * (0.7 + depth * 0.55);
        ctx.globalAlpha = 0.42 + depth * 0.5;
        ctx.fillRect(dot.x - size / 2, dot.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const placeIcons = () => {
      const { orbit } = layout();
      iconRefs.current.forEach((icon, index) => {
        if (!icon) return;
        const point = iconPoints[index];
        if (!point) return;
        const spun = rotate(point, motion.yaw, motion.pitch);
        const depth = (spun.z + 1) / 2;
        const front = spun.z > -0.02;
        icon.style.transform = `translate3d(${spun.x * orbit}px, ${spun.y * orbit}px, 0) scale(${0.7 + depth * 0.4})`;
        icon.style.opacity = String(0.42 + depth * 0.58);
        icon.style.zIndex = front ? String(12 + Math.round(depth * 8)) : "1";
        icon.style.pointerEvents = front ? "auto" : "none";
      });
    };

    const tick = () => {
      if (!motion.dragging) {
        motion.yawVel = motion.yawVel * 0.92 + (reduce ? 0 : 0.00013);
        motion.pitchVel *= 0.88;
        motion.yaw += motion.yawVel;
        motion.pitch = clamp(motion.pitch + motion.pitchVel, -0.55, 0.5);
      }
      if (motion.pointer) {
        motion.pointer.hot *= 0.9;
        if (motion.pointer.hot < 0.02) motion.pointer = null;
      }
      draw();
      placeIcons();
      stage.classList.add("is-ready");

      const settled =
        !motion.dragging &&
        !motion.pointer &&
        Math.abs(motion.yawVel) < 0.0008 &&
        Math.abs(motion.pitchVel) < 0.0008;
      if (!visible || document.hidden || (reduce && settled)) {
        running = false;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const localPoint = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        hot: 1,
      };
    };

    let tracking = false;

    const onDrag = (event: PointerEvent) => {
      if (!motion.dragging || event.pointerId !== motion.pointerId) return;
      const dx = event.clientX - motion.lastX;
      const dy = event.clientY - motion.lastY;
      if (
        Math.hypot(event.clientX - motion.originX, event.clientY - motion.originY) > 6
      ) {
        drag.current.moved = true;
      }
      const touch = event.pointerType !== "mouse";
      motion.yaw += dx * 0.0075;
      motion.yawVel = dx * 0.0075;
      if (!touch) {
        motion.pitch = clamp(motion.pitch - dy * 0.0055, -0.55, 0.5);
        motion.pitchVel = -dy * 0.0055;
      }
      motion.lastX = event.clientX;
      motion.lastY = event.clientY;
      const rect = stage.getBoundingClientRect();
      if (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        motion.pointer = localPoint(event);
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerId !== motion.pointerId) return;
      motion.dragging = false;
      motion.pointerId = -1;
      tracking = false;
      window.removeEventListener("pointermove", onDrag);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      start();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      motion.dragging = true;
      motion.pointerId = event.pointerId;
      motion.originX = event.clientX;
      motion.originY = event.clientY;
      motion.lastX = event.clientX;
      motion.lastY = event.clientY;
      motion.yawVel = 0;
      motion.pitchVel = 0;
      drag.current.moved = false;
      motion.pointer = localPoint(event);
      if (!tracking) {
        tracking = true;
        window.addEventListener("pointermove", onDrag);
        window.addEventListener("pointerup", onPointerUp);
        window.addEventListener("pointercancel", onPointerUp);
      }
      start();
    };

    const onHover = (event: PointerEvent) => {
      if (motion.dragging) return;
      motion.pointer = localPoint(event);
      start();
    };

    const stopClick = (event: MouseEvent) => {
      if (!drag.current.moved) return;
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    };

    const onVisibility = () => {
      if (!document.hidden && visible) start();
    };

    readColors();
    resize();
    start();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? false;
        if (visible) start();
      },
      { threshold: 0.05 }
    );
    intersection.observe(stage);
    const theme = new MutationObserver(readColors);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onHover);
    stage.addEventListener("click", stopClick, true);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      theme.disconnect();
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onHover);
      window.removeEventListener("pointermove", onDrag);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      stage.removeEventListener("click", stopClick, true);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <section className="galaxy-section">
      <p className="sr-only">{t.home.galaxyHint}</p>
      <div ref={stageRef} className="galaxy-stage">
        <canvas ref={canvasRef} className="galaxy-dots" aria-hidden="true" />
        {planets.map((planet, index) => {
          const body = (
            <>
              <span className={planet.mark ? "galaxy-icon galaxy-mark" : "galaxy-icon"}>
                {planet.mark ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={planet.mark} />
                  </svg>
                ) : (
                  <img src={planet.image} alt="" draggable={false} />
                )}
              </span>
              <span className="galaxy-name">{planet.name}</span>
            </>
          );
          const shared = {
            ref: (node: HTMLAnchorElement | null) => {
              iconRefs.current[index] = node;
            },
            href: planet.href,
            className: "galaxy-app",
            "aria-label": planet.name,
            draggable: false,
          };
          if (planet.external) {
            return (
              <a key={planet.key} {...shared} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            );
          }
          return (
            <Link key={planet.key} {...shared}>
              {body}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
