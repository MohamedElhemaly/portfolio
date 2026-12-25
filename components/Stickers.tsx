"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { makeDraggable, STICKER_ROT } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function Stickers({ items }: { items: string[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = listRef.current;
    if (!ul) return;
    const section = ul.closest("section") || ul.parentElement || document.body;
    const pills = Array.from(ul.querySelectorAll("li"));

    const mm = gsap.matchMedia();
    let draggables: ReturnType<typeof makeDraggable> = [];

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      pills.forEach((pill, i) => {
        gsap.set(pill, { rotation: STICKER_ROT[i % STICKER_ROT.length] });
      });

      gsap.from(pills, {
        scale: 0,
        stagger: 0.05,
        duration: 0.7,
        ease: "back.out(2)",
        scrollTrigger: { trigger: ul, start: "top 90%", once: true },
      });

      draggables = makeDraggable(pills, section);
    });

    return () => {
      draggables.forEach((d) => d.kill());
      mm.revert();
    };
  }, [items]);

  return (
    <ul ref={listRef} className="stickers">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
