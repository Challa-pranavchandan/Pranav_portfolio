"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tuning constants for the hanging badge pendulum simulation:
 * - GRAVITY_OVER_LENGTH: Restoring force (g/L). Higher = faster, snappier swing (~14 gives ~1.7s period).
 * - DAMPING: Viscous air/pivot friction. Higher = settles faster.
 * - MAX_ANGLE: Hard swing limit in radians (±70°).
 * - MAX_DRAG_ANGLE: Manual grab/drag limit in radians (±60°).
 * - MAX_OMEGA: Maximum angular velocity in rad/s when released from a fling.
 * - TWIST_STIFFNESS / TWIST_DAMPING: Secondary 3D rotateY wobble spring feel.
 */
const GRAVITY_OVER_LENGTH = 14;
const DAMPING = 0.9;
const MAX_ANGLE = (70 * Math.PI) / 180;
const MAX_DRAG_ANGLE = (60 * Math.PI) / 180;
const MAX_OMEGA = 12;
const TWIST_STIFFNESS = 30;
const TWIST_DAMPING = 2.5;

const FIXED_DT = 1 / 120;
const MAX_FRAME_DT = 0.05;
const STOP_THETA = (0.05 * Math.PI) / 180;
const STOP_OMEGA = 0.02;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

type PointerSample = {
  x: number;
  y: number;
  t: number;
  theta: number;
};

export function usePendulum() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pivotRef = useRef<HTMLDivElement>(null);
  const cardAssemblyRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lanyardRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);

  const simRef = useRef({
    theta: 0,
    omega: 0,
    phi: 0,
    phiVel: 0,
    lanyardTheta: 0,
    torque: 0,
    dragging: false,
    pointerId: null as number | null,
    downX: 0,
    downY: 0,
    downTime: 0,
    lastDragX: 0,
    samples: [] as PointerSample[],
    rafId: null as number | null,
    lastFrameTime: 0,
    accumulator: 0,
    inView: false,
    visible: true,
    hasTriggeredLoadSwing: false,
    idleTimer: null as number | null,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPref = () => setReducedMotion(mq.matches);
    updateMotionPref();
    mq.addEventListener("change", updateMotionPref);

    if (mq.matches) {
      return () => {
        mq.removeEventListener("change", updateMotionPref);
      };
    }

    const sim = simRef.current;

    const applyVisuals = () => {
      const { theta, omega, phi, lanyardTheta } = sim;

      if (cardAssemblyRef.current) {
        cardAssemblyRef.current.style.setProperty(
          "--theta",
          `${theta.toFixed(4)}rad`,
        );
        cardAssemblyRef.current.style.setProperty(
          "--phi",
          `${phi.toFixed(4)}rad`,
        );
        cardAssemblyRef.current.style.transform = `translateZ(0) rotateZ(${theta.toFixed(4)}rad) rotateY(${phi.toFixed(4)}rad)`;
      }

      if (lanyardRef.current) {
        const stretch = Math.min(1 + Math.abs(omega) * 0.004, 1.06);
        lanyardRef.current.style.transform = `rotate(${(lanyardTheta * 0.85).toFixed(4)}rad) scaleY(${stretch.toFixed(4)})`;
      }

      if (clipRef.current) {
        clipRef.current.style.transform = `rotate(${(theta * 0.4).toFixed(4)}rad)`;
      }

      if (sheenRef.current) {
        const sheenX = 50 + theta * 40;
        const sheenY = 50 - Math.abs(phi) * 20;
        const sheenOpacity = Math.min(Math.abs(omega) * 0.08, 0.55);
        sheenRef.current.style.setProperty("--sheen-x", `${sheenX.toFixed(1)}%`);
        sheenRef.current.style.setProperty("--sheen-y", `${sheenY.toFixed(1)}%`);
        sheenRef.current.style.opacity = sheenOpacity.toFixed(3);
      }

      if (shadowRef.current) {
        const offsetX = -theta * 60;
        const shadowOpacity = Math.max(0.18 - Math.abs(theta) * 0.08, 0.06);
        shadowRef.current.style.transform = `translateX(${offsetX.toFixed(1)}px)`;
        shadowRef.current.style.opacity = shadowOpacity.toFixed(3);
      }
    };

    const clearIdleTimer = () => {
      if (sim.idleTimer !== null) {
        window.clearTimeout(sim.idleTimer);
        sim.idleTimer = null;
      }
    };

    const scheduleIdleImpulse = () => {
      clearIdleTimer();
      if (!sim.inView || !sim.visible || sim.dragging) return;
      const delay = 12000 + Math.random() * 8000;
      sim.idleTimer = window.setTimeout(() => {
        if (!sim.inView || !sim.visible || sim.dragging) return;
        sim.omega += (Math.random() > 0.5 ? 1 : -1) * 0.25;
        startLoop();
      }, delay);
    };

    const stepPhysics = (dt: number) => {
      if (!sim.dragging) {
        const alpha =
          -GRAVITY_OVER_LENGTH * Math.sin(sim.theta) -
          DAMPING * sim.omega +
          sim.torque;
        sim.omega += alpha * dt;
        sim.theta += sim.omega * dt;

        if (sim.theta > MAX_ANGLE) {
          sim.theta = MAX_ANGLE;
          sim.omega *= -0.4;
        } else if (sim.theta < -MAX_ANGLE) {
          sim.theta = -MAX_ANGLE;
          sim.omega *= -0.4;
        }

        // Hover torque is an instantaneous nudge from pointer velocity
        sim.torque *= 0.85;
      }

      // Secondary 3D twist (phi) spring driven by omega
      const phiTarget = clamp(sim.omega * 0.04, -0.35, 0.35);
      const phiAlpha =
        TWIST_STIFFNESS * (phiTarget - sim.phi) - TWIST_DAMPING * sim.phiVel;
      sim.phiVel += phiAlpha * dt;
      sim.phi += sim.phiVel * dt;

      // Lanyard second-order lag follow
      sim.lanyardTheta += (sim.theta - sim.lanyardTheta) * 0.35;
    };

    const tick = (now: number) => {
      if (!sim.inView || !sim.visible) {
        sim.rafId = null;
        return;
      }

      const rawDt = (now - sim.lastFrameTime) / 1000;
      sim.lastFrameTime = now;
      const frameDt = Math.min(Math.max(rawDt, 0), MAX_FRAME_DT);
      sim.accumulator += frameDt;

      while (sim.accumulator >= FIXED_DT) {
        stepPhysics(FIXED_DT);
        sim.accumulator -= FIXED_DT;
      }

      applyVisuals();

      const atRest =
        !sim.dragging &&
        Math.abs(sim.theta) < STOP_THETA &&
        Math.abs(sim.omega) < STOP_OMEGA &&
        Math.abs(sim.phi) < 0.002 &&
        Math.abs(sim.phiVel) < 0.02 &&
        Math.abs(sim.torque) < 0.05;

      if (atRest) {
        sim.theta = 0;
        sim.omega = 0;
        sim.phi = 0;
        sim.phiVel = 0;
        sim.lanyardTheta = 0;
        sim.torque = 0;
        applyVisuals();
        sim.rafId = null;
        scheduleIdleImpulse();
        return;
      }

      sim.rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      clearIdleTimer();
      if (sim.rafId !== null || !sim.inView || !sim.visible) return;
      sim.lastFrameTime = performance.now();
      sim.accumulator = 0;
      sim.rafId = requestAnimationFrame(tick);
    };

    // Expose startLoop on container dataset/ref? Store on sim via closure-safe ref:
    startLoopRef.current = startLoop;
    clearIdleRef.current = clearIdleTimer;

    const handleVisibilityChange = () => {
      sim.visible = !document.hidden;
      if (!sim.visible) {
        if (sim.rafId !== null) {
          cancelAnimationFrame(sim.rafId);
          sim.rafId = null;
        }
        clearIdleTimer();
      } else if (
        Math.abs(sim.theta) >= STOP_THETA ||
        Math.abs(sim.omega) >= STOP_OMEGA
      ) {
        startLoop();
      } else {
        scheduleIdleImpulse();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        sim.inView = entry.isIntersecting;

        if (sim.inView) {
          if (!sim.hasTriggeredLoadSwing) {
            sim.hasTriggeredLoadSwing = true;
            sim.theta = (14 * Math.PI) / 180;
            sim.omega = 0;
            startLoop();
          } else if (
            Math.abs(sim.theta) >= STOP_THETA ||
            Math.abs(sim.omega) >= STOP_OMEGA
          ) {
            startLoop();
          } else {
            scheduleIdleImpulse();
          }
        } else {
          if (sim.rafId !== null) {
            cancelAnimationFrame(sim.rafId);
            sim.rafId = null;
          }
          clearIdleTimer();
        }
      },
      { threshold: 0.15 },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      mq.removeEventListener("change", updateMotionPref);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observer.disconnect();
      clearIdleTimer();
      if (sim.rafId !== null) {
        cancelAnimationFrame(sim.rafId);
        sim.rafId = null;
      }
    };
  }, []);

  const startLoopRef = useRef<() => void>(() => {});
  const clearIdleRef = useRef<() => void>(() => {});

  const getPivotCoords = () => {
    const pivot = pivotRef.current;
    if (!pivot) return { x: 0, y: 0 };
    const rect = pivot.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top };
  };

  const pushSample = (x: number, y: number, t: number, theta: number) => {
    const samples = simRef.current.samples;
    samples.push({ x, y, t, theta });
    if (samples.length > 4) {
      samples.shift();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    if (event.button !== 0 && event.pointerType === "mouse") return;

    const card = cardRef.current;
    if (!card) return;

    const sim = simRef.current;
    clearIdleRef.current();
    sim.dragging = true;
    sim.pointerId = event.pointerId;
    sim.downX = event.clientX;
    sim.downY = event.clientY;
    sim.downTime = performance.now();
    sim.lastDragX = event.clientX;
    sim.samples = [];

    card.setPointerCapture(event.pointerId);
    card.style.cursor = "grabbing";
    card.style.userSelect = "none";

    const pivot = getPivotCoords();
    const dx = event.clientX - pivot.x;
    const dy = Math.max(event.clientY - pivot.y, 40);
    const angle = clamp(Math.atan2(dx, dy), -MAX_DRAG_ANGLE, MAX_DRAG_ANGLE);
    pushSample(event.clientX, event.clientY, sim.downTime, angle);
    startLoopRef.current();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const sim = simRef.current;
    const card = cardRef.current;
    if (!card) return;

    const now = performance.now();

    if (sim.dragging && sim.pointerId === event.pointerId) {
      const pivot = getPivotCoords();
      const dx = event.clientX - pivot.x;
      const dy = Math.max(event.clientY - pivot.y, 40);
      const targetTheta = clamp(
        Math.atan2(dx, dy),
        -MAX_DRAG_ANGLE,
        MAX_DRAG_ANGLE,
      );

      // Smooth angle slightly to prevent pointer jitter
      sim.theta += (targetTheta - sim.theta) * 0.45;

      // Subtle 3D twist from horizontal drag velocity
      const moveX = event.clientX - sim.lastDragX;
      sim.lastDragX = event.clientX;
      sim.phiVel += clamp(moveX * 0.15, -4, 4);

      pushSample(event.clientX, event.clientY, now, sim.theta);
      startLoopRef.current();
      return;
    }

    // Hover push (mouse and pen only)
    if (event.pointerType === "touch") return;

    pushSample(event.clientX, event.clientY, now, sim.theta);
    const samples = sim.samples;
    if (samples.length < 2) return;

    const oldest = samples[0];
    const newest = samples[samples.length - 1];
    const elapsedSec = (newest.t - oldest.t) / 1000;
    if (elapsedSec <= 0.002) return;

    const vx = (newest.x - oldest.x) / elapsedSec;
    const cardRect = card.getBoundingClientRect();
    const pivot = getPivotCoords();
    const leverArm = clamp(
      (event.clientY - pivot.y) / Math.max(cardRect.height, 1),
      0,
      1.5,
    );

    const torque = clamp(vx * leverArm * 0.004, -40, 40);
    if (Math.abs(torque) > 0.2) {
      sim.torque = torque;
      sim.phiVel += clamp(vx * 0.001, -2, 2);
      startLoopRef.current();
    }
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const sim = simRef.current;
    const card = cardRef.current;
    if (!sim.dragging || sim.pointerId !== event.pointerId) return;

    if (card && card.hasPointerCapture(event.pointerId)) {
      card.releasePointerCapture(event.pointerId);
    }
    if (card) {
      card.style.cursor = "grab";
      card.style.userSelect = "";
    }

    sim.dragging = false;
    sim.pointerId = null;

    const now = performance.now();
    const dist = Math.hypot(event.clientX - sim.downX, event.clientY - sim.downY);
    const duration = now - sim.downTime;

    // Simple tap impulse (especially on touch)
    if (dist < 8 && duration < 250 && card) {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const direction = event.clientX >= centerX ? 1 : -1;
      sim.omega = clamp(sim.omega + direction * 1.2, -MAX_OMEGA, MAX_OMEGA);
      startLoopRef.current();
      return;
    }

    // Estimate angular velocity from last few pointer samples
    const samples = sim.samples;
    if (samples.length >= 2) {
      const oldest = samples[0];
      const newest = samples[samples.length - 1];
      const elapsedSec = (newest.t - oldest.t) / 1000;
      if (elapsedSec > 0.004) {
        const measuredOmega = (newest.theta - oldest.theta) / elapsedSec;
        sim.omega = clamp(measuredOmega, -MAX_OMEGA, MAX_OMEGA);
      }
    }

    sim.samples = [];
    startLoopRef.current();
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    if (simRef.current.dragging) return;
    if (event.pointerType === "touch") return;
    simRef.current.samples = [];
  };

  const cardHandlers = reducedMotion
    ? {}
    : {
        onPointerDown: handlePointerDown,
        onPointerMove: handlePointerMove,
        onPointerUp: endDrag,
        onPointerCancel: endDrag,
        onPointerLeave: handlePointerLeave,
      };

  return {
    containerRef,
    pivotRef,
    cardAssemblyRef,
    cardRef,
    lanyardRef,
    clipRef,
    sheenRef,
    shadowRef,
    reducedMotion,
    cardHandlers,
  };
}
