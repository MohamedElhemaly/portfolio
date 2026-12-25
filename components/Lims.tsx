"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lims, me } from "@/content/content";
import { makeDraggable } from "@/lib/motion";
import Rise from "./Rise";
import Title from "./Title";
import Stickers from "./Stickers";

gsap.registerPlugin(ScrollTrigger);

export default function Lims() {
  const sectionRef = useRef<HTMLElement>(null);
  const arRef = useRef<HTMLSpanElement>(null);
  const shotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const ar = arRef.current;
    const shotsWrap = shotsRef.current;
    if (!section || !ar || !shotsWrap) return;

    const shots = Array.from(shotsWrap.querySelectorAll(".shot"));
    const mm = gsap.matchMedia();
    let draggables: ReturnType<typeof makeDraggable> = [];

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ar,
        { "--w": 200, scale: 0.7 },
        {
          "--w": 900,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ar,
            start: "top 95%",
            end: "top 25%",
            scrub: true,
          },
        }
      );

      gsap.from(shots, {
        yPercent: 130,
        rotation: (i) => (i % 2 ? 6 : -6),
        stagger: 0.12,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: shotsWrap, start: "top 85%", once: true },
      });

      draggables = makeDraggable(shots, section);
    });

    return () => {
      draggables.forEach((d) => d.kill());
      mm.revert();
    };
  }, []);

  return (
    <section id="lims" ref={sectionRef} className="sheet g-sage">
      <Rise />
      <div className="head lims-head">
        <h2 className="lims-title">
          <span ref={arRef} className="ar lims-ar" lang="ar" dir="rtl">
            {lims.arabic}
          </span>
          <Title text={lims.title} fx="swing" as="span" className="title" />
        </h2>
        <div className="head-side">
          <p>{lims.description}</p>
          <div className="links">
            <a className="btn btn-line" href={`mailto:${me.email}?subject=LIMS%20walkthrough`}>
              {lims.ctaLabel}
            </a>
          </div>
          <p className="lims-status">{lims.status}</p>
        </div>
      </div>

      <div className="sa-low">
        <div className="lims-facts">
          <h3>{lims.factsHeading}</h3>
          <p>{lims.factsText}</p>
          <Stickers items={lims.stickers} />
        </div>

        <div ref={shotsRef} className="shots">
          {lims.shots.map((shot, i) => (
            <figure key={shot.caption} className={`shot s${i + 1}`}>
              <div className="shot-cover">
                <span className="shot-key">{shot.keyHint}</span>
                <strong>{shot.caption}</strong>
                <span className="shot-rule" />
                <p>{shot.note}</p>
              </div>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
