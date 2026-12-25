"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sodfa } from "@/content/content";
import Rise from "./Rise";
import Title from "./Title";
import Stickers from "./Stickers";
import Pic from "./Pic";

gsap.registerPlugin(ScrollTrigger);

export default function Sodfa() {
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const figures = Array.from(deck.querySelectorAll("figure"));

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        figures.slice(0, -1).forEach((fig, i) => {
          const card = fig.firstElementChild;
          if (!card) return;
          gsap.to(card, {
            scale: 0.88 + 0.04 * i,
            rotation: i ? 2 : -2.5,
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: {
              trigger: figures[i + 1],
              start: "top bottom",
              end: "top 20%",
              scrub: true,
            },
          });
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="sodfa" className="sheet g-violet">
      <Rise />
      <div className="sx">
        <div className="head sx-head">
          <div>
            <span className="ar sodfa-ar" lang="ar" dir="rtl">
              {sodfa.arabic}
            </span>
            <Title text={sodfa.title} fx="roll" />
          </div>
          <div className="head-side">
            <p>{sodfa.description}</p>
            <div className="links">
              <a className="btn btn-line" href={sodfa.ctaUrl} target="_blank" rel="noreferrer">
                {sodfa.ctaLabel}
              </a>
            </div>
            <Stickers items={sodfa.stickers} />
          </div>
        </div>

        <div ref={deckRef} className="deck">
          {sodfa.cards.map((c) => (
            <figure key={c.caption}>
              <div className="card">
                {c.img ? (
                  <Pic n={c.img} w={c.w} h={c.h} alt={c.alt} />
                ) : (
                  <div className="typo-screen typo-violet">
                    <span className="typo-kicker">Sodfa Admin</span>
                    <strong>{c.caption}</strong>
                    <span className="typo-rule" />
                    <span className="typo-caption">{c.coverSub}</span>
                  </div>
                )}
                <figcaption>{c.caption}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
