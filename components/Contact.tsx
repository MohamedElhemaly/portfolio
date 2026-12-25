"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactMeta, me } from "@/content/content";
import Rise from "./Rise";
import Title from "./Title";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const arRef = useRef<HTMLDivElement>(null);
  const meRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const ar = arRef.current;
    const meEl = meRef.current;
    const links = linksRef.current;
    if (!section || !ar || !meEl || !links) return;

    const rows = Array.from(links.querySelectorAll(".ct-row"));
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ar,
        { "--w": 100, xPercent: 12 },
        {
          "--w": 900,
          xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.6,
          },
        }
      );

      gsap.from(meEl, {
        yPercent: 55,
        rotation: 6,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });

      gsap.from(rows, {
        xPercent: -30,
        opacity: 0,
        stagger: 0.09,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: { trigger: links, start: "top 85%", once: true },
      });
    });

    return () => mm.revert();
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${me.email}`;
    }
  };

  const portrait = me.portraits[0];

  return (
    <footer id="contact" ref={sectionRef} className="sheet g-leaf">
      <Rise />
      <div ref={arRef} className="ct-ar ar" lang="ar" dir="rtl" aria-hidden="true">
        {me.arabicName}
      </div>

      <div className="ct">
        <Title text={contactMeta.title} fx="drop" />

        <div className="ct-mail">
          <a href={`mailto:${me.email}`}>{me.email}</a>
          <button
            type="button"
            className="btn btn-solid"
            onClick={handleCopy}
            aria-live="polite"
          >
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>

        <div ref={linksRef} className="ct-links">
          <a className="ct-row" href={me.linkedin} target="_blank" rel="noreferrer">
            <b>LinkedIn</b>
            <span>{me.linkedinLabel}</span>
          </a>
          <a className="ct-row" href={me.github} target="_blank" rel="noreferrer">
            <b>GitHub</b>
            <span>{me.githubLabel}</span>
          </a>
          <a className="ct-row" href={me.cv} download>
            <b>CV</b>
            <span>Download the PDF</span>
          </a>
        </div>

        <p className="ct-close">{me.closingLine}</p>
      </div>

      <div ref={meRef} className="ct-me">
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
    </footer>
  );
}
