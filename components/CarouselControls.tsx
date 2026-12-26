"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/scroll";
import { ArrowIcon } from "./Icon";

interface Props {
  targetId: string;
  count: number;
  previousLabel: string;
  nextLabel: string;
}

export function CarouselControls({ targetId, count, previousLabel, nextLabel }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const track = document.getElementById(targetId);
    if (!track) return;
    let frame = 0;
    function sync() {
      frame = 0;
      const item = track!.firstElementChild as HTMLElement | null;
      if (!item) return;
      const step = item.offsetWidth + parseFloat(getComputedStyle(track!).columnGap || "0");
      setIndex(Math.min(count - 1, Math.round(Math.abs(track!.scrollLeft) / step)));
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [targetId, count]);

  function go(target: number) {
    const track = document.getElementById(targetId);
    const item = track?.children[target] as HTMLElement | undefined;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !item || !first) return;
    track.scrollTo({
      left: item.offsetLeft - first.offsetLeft,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  return (
    <div className="carousel-controls">
      <button
        type="button"
        className="carousel-button"
        aria-label={previousLabel}
        aria-controls={targetId}
        disabled={index === 0}
        onClick={() => go(index - 1)}
      >
        <ArrowIcon className="is-back" />
      </button>
      <div className="carousel-dots" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className={i === index ? "is-active" : undefined} />
        ))}
      </div>
      <button
        type="button"
        className="carousel-button"
        aria-label={nextLabel}
        aria-controls={targetId}
        disabled={index === count - 1}
        onClick={() => go(index + 1)}
      >
        <ArrowIcon />
      </button>
    </div>
  );
}
