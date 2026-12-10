"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { personalProjects } from "../projects/project-data";
import { countryRings, landRings } from "./earth-borders";
import { useLanguage } from "./language";
import { socials } from "./social-marks";
import "./app-galaxy.css";

type Vec = { x: number; y: number; z: number };

const appIcons: Record<string, string> = {
  "/proportion": "/projects/icons/proportion.svg",
  "/flashbackcam": "/projects/icons/flashback-cam.png",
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

const horizon = 0.07;

function strokeBorders(
  ctx: CanvasRenderingContext2D,
  rings: number[][],
  yaw: number,
  pitch: number,
  cx: number,
  cy: number,
  radius: number,
  color: string,
  alpha: number,
  width: number,
) {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  ctx.beginPath();
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;

  for (const ring of rings) {
    let previous: { x: number; y: number; z: number } | null = null;
    let drawing = false;
    for (let index = 0; index < ring.length; index += 3) {
      const x1 = ring[index]! * cosY + ring[index + 2]! * sinY;
      const z1 = -ring[index]! * sinY + ring[index + 2]! * cosY;
      const point = {
        x: cx + x1 * radius,
        y: cy + (ring[index + 1]! * cosP - z1 * sinP) * radius,
        z: ring[index + 1]! * sinP + z1 * cosP,
      };
      const front = point.z > horizon;
      const wasFront = previous ? previous.z > horizon : false;
      if (previous && front !== wasFront) {
        const t = (horizon - previous.z) / (point.z - previous.z || 1);
        const edgeX = previous.x + (point.x - previous.x) * t;
        const edgeY = previous.y + (point.y - previous.y) * t;
        if (front) {
          ctx.moveTo(edgeX, edgeY);
          ctx.lineTo(point.x, point.y);
          drawing = true;
        } else if (drawing) {
          ctx.lineTo(edgeX, edgeY);
          drawing = false;
        }
      } else if (front) {
        if (drawing) ctx.lineTo(point.x, point.y);
        else ctx.moveTo(point.x, point.y);
        drawing = true;
      } else {
        drawing = false;
      }
      previous = point;
    }
  }

  ctx.stroke();
  ctx.globalAlpha = 1;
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
    const lightMode =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(max-width: 768px)").matches;
    // Rebuild the sphere for mobile — slicing the dense set only keeps the
    // northern hemisphere and makes the globe look split top/bottom.
    const sourceDots = lightMode ? sphere(2200) : dots;
    const dotCount = sourceDots.length;
    const activeDots = placed.slice(0, dotCount);
    const idleYaw = reduce ? 0 : 0.00055;
    const ctx = context;
    let frame = 0;
    let running = false;
    let visible = true;
    let iconSize = 68;
    let lastTick = performance.now();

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
      for (let index = 0; index < dotCount; index++) {
        const point = rotate(sourceDots[index]!, yaw, pitch);
        const dot = activeDots[index]!;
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
      activeDots.sort((a, b) => a.z - b.z);
      const coast = Math.max(0.6, planet * 0.0028);
      const border = Math.max(0.4, planet * 0.0016);
      if (!lightMode) {
        ctx.filter = `blur(${Math.max(0.55, planet * 0.0022)}px)`;
      }
      strokeBorders(ctx, landRings, yaw, pitch, cx, cy, planet, accent, 0.32, coast);
      strokeBorders(ctx, countryRings, yaw, pitch, cx, cy, planet, accent, 0.18, border);
      ctx.filter = "none";
      ctx.fillStyle = accent;
      for (const dot of activeDots) {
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
      const now = performance.now();
      const dt = clamp((now - lastTick) / 16.67, 0.5, 2);
      lastTick = now;

      if (!motion.dragging) {
        const coasting =
          Math.abs(motion.yawVel) > 0.0025 || Math.abs(motion.pitchVel) > 0.002;
        if (reduce) {
          motion.yawVel *= Math.pow(0.8, dt);
          motion.pitchVel *= Math.pow(0.8, dt);
        } else if (coasting) {
          const friction = 0.00011 * dt;
          motion.yawVel -= Math.sign(motion.yawVel) * Math.min(friction, Math.abs(motion.yawVel));
          motion.pitchVel -=
            Math.sign(motion.pitchVel) * Math.min(friction, Math.abs(motion.pitchVel));
        } else {
          motion.yawVel += (idleYaw - motion.yawVel) * (1 - Math.pow(1 - 0.035, dt));
          motion.pitchVel *= Math.pow(0.92, dt);
        }
        motion.yaw += motion.yawVel * dt;
        motion.pitch = clamp(motion.pitch + motion.pitchVel * dt, -0.55, 0.5);
      }
      if (motion.pointer) {
        motion.pointer.hot *= Math.pow(0.9, dt);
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
      lastTick = performance.now();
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
    const flicks: { yaw: number; pitch: number; t: number }[] = [];

    const rememberFlick = (yaw: number, pitch: number) => {
      const now = performance.now();
      flicks.push({ yaw, pitch, t: now });
      const horizon = now - 110;
      while (flicks.length > 0 && flicks[0]!.t < horizon) flicks.shift();
      const first = flicks[0];
      if (!first) return;
      const frames = Math.max(1, (now - first.t) / 16.67);
      const sumYaw = flicks.reduce((sum, sample) => sum + sample.yaw, 0);
      const sumPitch = flicks.reduce((sum, sample) => sum + sample.pitch, 0);
      motion.yawVel = clamp(sumYaw / frames, -0.08, 0.08);
      motion.pitchVel = clamp(sumPitch / frames, -0.05, 0.05);
    };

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
      const yawStep = dx * 0.0075;
      const pitchStep = touch ? 0 : -dy * 0.0055;
      motion.yaw += yawStep;
      if (!touch) motion.pitch = clamp(motion.pitch + pitchStep, -0.55, 0.5);
      rememberFlick(yawStep, pitchStep);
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
      flicks.length = 0;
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
