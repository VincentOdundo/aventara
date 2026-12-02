"use client";
import { useState, useEffect, useRef } from "react";
import { Photo } from "../ui/Photo";

/**
 * Rotating hero stills. A slide may carry `video` (an atmosphere-only loop of
 * the same photo): it plays only while that slide is showing, never preloads,
 * and is skipped under reduced motion, Save-Data or 2G — the still remains the
 * LCP image and the fallback.
 */
export function HomeHeroPhotos({ photos }) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [motionOk, setMotionOk] = useState(false);
  const videos = useRef({});

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = navigator.connection;
    const slow = conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""));
    setMotionOk(!reduce && !slow);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % photos.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [photos.length]);

  useEffect(() => {
    Object.entries(videos.current).forEach(([i, v]) => {
      if (!v) return;
      if (Number(i) === heroIdx) v.play().catch(() => {});
      else v.pause();
    });
  }, [heroIdx, motionOk]);

  return (
    <>
      {photos.map((p, idx) => (
        <div
          key={p.src}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === heroIdx ? "opacity-100" : "opacity-0"
          }`}
        >
          <Photo
            src={p.src}
            alt={p.alt}
            focus={p.focus}
            priority={idx === 0}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="absolute inset-0 w-full h-full"
          />
          {p.video && motionOk && (
            <video
              ref={(el) => {
                videos.current[idx] = el;
              }}
              src={p.video}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: p.focus }}
            />
          )}
        </div>
      ))}
    </>
  );
}
