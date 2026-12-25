"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  credentials,
  education,
  experience,
  experienceMeta,
  me,
} from "@/content/content";
import { makeDraggable } from "@/lib/motion";
import Rise from "./Rise";
import Title from "./Title";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const sideRef = useRef<HTMLDivElement>(null);
  const meRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const side = sideRef.current;
    const meEl = meRef.current;
    const list = listRef.current;
    if (!section || !side || !meEl || !list) return;

    const rows = Array.from(list.querySelectorAll("li"));
    const creds = Array.from(side.querySelectorAll(".cred"));
    const mm = gsap.matchMedia();
    let draggables: ReturnType<typeof makeDraggable> = [];

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      rows.forEach((li, i) => {
        gsap.from(li, {
          xPercent: i % 2 ? 14 : -14,
          rotation: i % 2 ? 2 : -2,
          ease: "none",
          scrollTrigger: {
            trigger: li,
            start: "top bottom",
            end: "top 70%",
            scrub: 0.5,
          },
        });
      });

      gsap.from(meEl, {
        yPercent: 22,
        ease: "none",
        scrollTrigger: {
          trigger: side,
          start: "top bottom",
          end: "top 10%",
          scrub: true,
        },
      });

      gsap.from(creds, {
        scale: 0.2,
        rotation: (i) => (i ? 60 : -60),
        stagger: 0.15,
        duration: 1.2,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: side, start: "top 55%", once: true },
      });

      draggables = makeDraggable(creds, section);
    });

    return () => {
      draggables.forEach((d) => d.kill());
      mm.revert();
    };
  }, []);

  const portrait = me.portraits[0];

  return (
    <section id="experience" ref={sectionRef} className="sheet g-peach">
      <Rise />
      <Title text={experienceMeta.title} fx="skid" />

      <div className="xp-grid">
        <ul ref={listRef} className="xp">
          {experience.map((item) => (
            <li key={`${item.role}-${item.where}`}>
              <div className="xp-head">
                <h3>{item.role}</h3>
                <span className="xp-date">{item.date}</span>
              </div>
              <p className="where">{item.where}</p>
              <p>{item.text}</p>
            </li>
          ))}
          <li className="xp-edu">
            <div className="xp-head">
              <h3>{education.degree}</h3>
              <span className="xp-date">{education.year}</span>
            </div>
            <p className="where">{education.school}</p>
            <p>{education.grade}</p>
          </li>
        </ul>

        <div ref={sideRef} className="xp-side">
          <div ref={meRef} className="xp-me">
            <img
              src={portrait.src}
              width={portrait.w}
              height={portrait.h}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </div>

          {credentials.map((card, i) => (
            <div key={card.heading} className={`cred c${i + 1}`}>
              <h4>{card.heading}</h4>
              <ul>
                {card.items.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
