"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealDirection = "up" | "left" | "right" | "scale";

export function ScrollReveal({
  children,
  direction = "up",
  delayMs = 0,
  className = "",
}: {
  children: React.ReactNode;
  direction?: RevealDirection;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === "left"
      ? "-translate-x-8 opacity-0"
      : direction === "right"
      ? "translate-x-8 opacity-0"
      : direction === "scale"
      ? "scale-[0.96] translate-y-4 opacity-0"
      : "translate-y-7 opacity-0";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function ScrollProgressBar({
  accentColor = "#0077ff",
}: {
  accentColor?: string;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="no-print fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none">
      <div
        className="h-full transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%`, backgroundColor: accentColor }}
      />
    </div>
  );
}

/**
 * Scroll-triggered number roll-up animation (e.g. "+38%" or "96" or "1.3s").
 */
export function ScrollAnimatedMetric({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const match = value.match(/^([^0-9.-]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 700;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const current = (target * eased).toFixed(decimals);
          setDisplay(`${prefix}${current}${suffix}`);
          if (t < 1) requestAnimationFrame(tick);
          else setDisplay(value);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/**
 * Scroll-scrubbed parallax container that subtly shifts/scales children based on viewport scroll position.
 */
export function ScrollParallaxFrame({
  children,
  className = "",
  intensity = 18,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const centerRatio = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.max(-1, Math.min(1, centerRatio));
      setOffsetY(-clamped * intensity);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [intensity]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        style={{ transform: `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(1.04)` }}
        className="h-full w-full transition-transform duration-75 ease-out will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Scroll-triggered animated bar fill (0% -> target%).
 */
export function ScrollAnimatedBar({
  percent,
  color = "#10b981",
  className = "",
}: {
  percent: number;
  color?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setFilled(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`h-2 w-full overflow-hidden rounded-full bg-white/10 ${className}`}
    >
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{
          width: filled ? `${Math.max(0, Math.min(100, percent))}%` : "0%",
          backgroundColor: color,
        }}
      />
    </div>
  );
}
