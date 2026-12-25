"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export type TitleFx = "drop" | "skid" | "roll" | "swing";

const FX: Record<TitleFx, gsap.TweenVars> = {
  drop: {
    yPercent: -190,
    rotation: () => gsap.utils.random(-50, 50),
    opacity: 0,
    stagger: 0.04,
    duration: 1.1,
    ease: "bounce.out",
  },
  skid: {
    xPercent: -140,
    skewX: 38,
    opacity: 0,
    stagger: 0.03,
    duration: 1,
    ease: "expo.out",
  },
  roll: {
    xPercent: 260,
    rotation: 200,
    opacity: 0,
    stagger: 0.05,
    duration: 1.2,
    ease: "expo.out",
  },
  swing: {
    rotation: -110,
    transformOrigin: "50% 260%",
    opacity: 0,
    stagger: 0.07,
    duration: 1.4,
    ease: "expo.out",
  },
};

export default function Title({
  text,
  fx,
  className = "title",
  as = "h2",
}: {
  text: string;
  fx: TitleFx;
  className?: string;
  as?: "h2" | "span";
}) {
  const el = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let split: SplitText | null = null;
      try {
        split = SplitText.create(node, {
          type: "words,chars",
          charsClass: "ch",
          wordsClass: "wd",
        });
        gsap.from(split.chars, {
          ...FX[fx],
          scrollTrigger: { trigger: node, start: "top 84%", once: true },
        });
      } catch {
        const chars = node.querySelectorAll(".ch");
        if (chars.length) {
          gsap.from(chars, {
            ...FX[fx],
            scrollTrigger: { trigger: node, start: "top 84%", once: true },
          });
        }
      }
      return () => {
        split?.revert();
      };
    });

    return () => mm.revert();
  }, [fx, text]);

  if (as === "span") {
    return (
      <span ref={el as React.RefObject<HTMLSpanElement>} className={className}>
        {text}
      </span>
    );
  }

  return (
    <h2 ref={el as React.RefObject<HTMLHeadingElement>} className={className}>
      {text}
    </h2>
  );
}
