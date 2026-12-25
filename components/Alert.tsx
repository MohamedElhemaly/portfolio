"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { alertMeta, alertSteps } from "@/content/content";
import { centerOf } from "@/lib/motion";
import Rise from "./Rise";
import Title from "./Title";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

export default function Alert() {
  const pinRef = useRef<HTMLDivElement>(null);
  const skRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const packRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const pinEl = pinRef.current;
    const sk = skRef.current;
    const line = lineRef.current;
    const pack = packRef.current;
    if (!pinEl || !sk || !line || !pack) return;

    const steps = stepRefs.current.filter(Boolean) as HTMLLIElement[];
    const pins = steps.map((li) => li.querySelector(".pin") as HTMLElement);

    // Build serpentine SVG path connecting pins in order 1->2->3->4->5->6
    const buildPath = () => {
      if (pins.some((p) => !p)) return;
      const pts = pins.map((p) => centerOf(p, sk));
      let d = `M${pts[0].x},${pts[0].y}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        if (Math.abs(a.x - b.x) < 8 && window.innerWidth >= 900) {
          // Turn down the right edge between row 1 (col 3) and row 2 (col 3)
          const pad = Math.min(84, sk.clientWidth * 0.06);
          d += ` C${a.x + pad},${a.y} ${b.x + pad},${b.y} ${b.x},${b.y}`;
        } else if (Math.abs(a.y - b.y) > 8) {
          d += ` C${a.x},${a.y + 34} ${b.x},${b.y - 34} ${b.x},${b.y}`;
        } else {
          const mid = (a.x + b.x) / 2;
          d += ` C${mid},${a.y} ${mid},${b.y} ${b.x},${b.y}`;
        }
      }
      line.setAttribute("d", d);
    };

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
      () => {
        steps.forEach((li, i) => li.classList.toggle("lit", i === 0));
        buildPath();
        ScrollTrigger.addEventListener("refreshInit", buildPath);
        gsap.set(pack, { opacity: 1 });

        const tl = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: "+=220%",
            pin: pinEl,
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              steps.forEach((li, i) => {
                li.classList.toggle("lit", self.progress >= i / 5 - 0.03);
              });
            },
          },
        });

        tl.fromTo(line, { drawSVG: "0%" }, { drawSVG: "100%" }, 0).to(
          pack,
          {
            motionPath: {
              path: line,
              align: line,
              alignOrigin: [0.5, 0.5],
            },
          },
          0
        );

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", buildPath);
        };
      }
    );

    // On mobile or reduced motion, light all six steps so nothing looks incomplete
    mm.add(
      "(max-width: 899px), (max-height: 599px), (prefers-reduced-motion: reduce)",
      () => {
        steps.forEach((li) => li.classList.add("lit"));
        gsap.set(pack, { opacity: 0 });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="stack" className="sheet g-sun">
      <Rise />
      <div ref={pinRef} className="sk-pin">
        <Title text={alertMeta.title} fx="drop" />

        <div ref={skRef} className="sk">
          <svg aria-hidden="true">
            <path ref={lineRef} id="line" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <span ref={packRef} className="pack" aria-hidden="true">
            ALERT
          </span>

          <ol>
            {alertSteps.map((step, i) => (
              <li
                key={step.heading}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className={i === 0 ? "lit" : ""}
              >
                <span className="pin" aria-hidden="true" />
                <h3>{step.heading}</h3>
                <p>{step.line}</p>
                <ul>
                  {step.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <p className="sk-foot">{alertMeta.closing}</p>
      </div>
    </section>
  );
}
