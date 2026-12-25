"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hardeningCards, hardeningMeta } from "@/content/content";
import { isReducedMotion } from "@/lib/motion";
import Rise from "./Rise";
import Title from "./Title";
import Stickers from "./Stickers";

gsap.registerPlugin(ScrollTrigger);

export default function Hardening() {
  const [active, setActive] = useState(0);
  const prevRef = useRef(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const paneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.from(screen, {
        rotationY: -38,
        xPercent: 24,
        scale: 0.8,
        transformOrigin: "100% 50%",
        ease: "none",
        scrollTrigger: {
          trigger: screen.closest(".cl"),
          start: "top bottom",
          end: "top 25%",
          scrub: 0.5,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const selectTab = (index: number, focus = false) => {
    if (index === active) return;
    const dir = index > prevRef.current ? 1 : -1;
    prevRef.current = index;
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();

    const pane = paneRefs.current[index];
    if (!pane || isReducedMotion()) return;

    gsap.fromTo(
      pane,
      {
        clipPath:
          dir > 0
            ? "inset(100% 0% 0% 0% round 24px)"
            : "inset(0% 0% 100% 0% round 24px)",
        yPercent: dir > 0 ? 12 : -12,
      },
      {
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        yPercent: 0,
        duration: 0.75,
        ease: "expo.out",
        clearProps: "clipPath,transform",
      }
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      next = (idx + 1) % hardeningCards.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      next = (idx - 1 + hardeningCards.length) % hardeningCards.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      next = hardeningCards.length - 1;
    } else {
      return;
    }
    selectTab(next, true);
  };

  return (
    <section id="hardening" className="sheet g-royal">
      <Rise />
      <div className="head">
        <Title text={hardeningMeta.title} fx="drop" />
        <div className="head-side">
          <p>{hardeningMeta.description}</p>
          <Stickers items={hardeningMeta.stickers} />
        </div>
      </div>

      <div className="cl">
        <div className="cl-tabs" role="tablist" aria-orientation="vertical" aria-label="Hardening areas">
          {hardeningCards.map((card, i) => (
            <button
              key={card.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${card.id}`}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-controls={`panel-${card.id}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => selectTab(i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
            >
              <b>{card.tab}</b>
              <span>{card.tabSub}</span>
            </button>
          ))}
        </div>

        <div ref={screenRef} className="cl-screen">
          {hardeningCards.map((card, i) => (
            <div
              key={card.id}
              ref={(el) => {
                paneRefs.current[i] = el;
              }}
              id={`panel-${card.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${card.id}`}
              className={`pane ${active === i ? "on" : ""}`}
            >
              <div className="code-card">
                <div className="code-head">
                  <span className="code-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="code-file">{card.filename}</span>
                </div>
                <pre>
                  <code>{card.code}</code>
                </pre>
                <p className="code-prose">{card.prose}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
