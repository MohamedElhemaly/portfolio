"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Rise() {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node || !node.parentElement) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        node,
        { scaleY: 0 },
        {
          keyframes: { scaleY: [0, 1, 0], easeEach: "sine.inOut" },
          ease: "none",
          scrollTrigger: {
            trigger: node.parentElement,
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return <div ref={el} className="rise" aria-hidden="true" />;
}
