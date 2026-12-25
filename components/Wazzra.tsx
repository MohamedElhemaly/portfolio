"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { me, wazzra } from "@/content/content";
import { centerOf, curveBetween, isReducedMotion, makeDraggable } from "@/lib/motion";
import Rise from "./Rise";
import Title from "./Title";
import Stickers from "./Stickers";
import Pic from "./Pic";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export default function Wazzra() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);
  const packetRef = useRef<HTMLSpanElement>(null);
  const slidesRef = useRef<HTMLDivElement>(null);

  const nodeYou = useRef<HTMLDivElement>(null);
  const nodeMw = useRef<HTMLDivElement>(null);
  const nodeDrizzle = useRef<HTMLDivElement>(null);
  const nodeTurso = useRef<HTMLDivElement>(null);
  const respMine = useRef<HTMLDivElement>(null);
  const respOther = useRef<HTMLDivElement>(null);

  const p1 = useRef<SVGPathElement>(null);
  const p2 = useRef<SVGPathElement>(null);
  const p3 = useRef<SVGPathElement>(null);
  const p4a = useRef<SVGPathElement>(null);
  const p4b = useRef<SVGPathElement>(null);

  const [slug, setSlug] = useState(wazzra.defaultTenant);
  const [liveLine, setLiveLine] = useState(wazzra.idleLine);
  const [mineLog, setMineLog] = useState<string[]>([]);
  const [otherLog, setOtherLog] = useState<string[]>([]);
  const [activeNode, setActiveNode] = useState<string>("");
  const busyRef = useRef(false);

  // Draw measured paths for the interactive routing diagram
  useEffect(() => {
    const flow = flowRef.current;
    if (!flow) return;

    const draw = () => {
      if (
        !nodeYou.current ||
        !nodeMw.current ||
        !nodeDrizzle.current ||
        !nodeTurso.current ||
        !respMine.current ||
        !respOther.current
      ) {
        return;
      }
      const you = centerOf(nodeYou.current, flow);
      const mw = centerOf(nodeMw.current, flow);
      const dr = centerOf(nodeDrizzle.current, flow);
      const tu = centerOf(nodeTurso.current, flow);
      const r1 = centerOf(respMine.current, flow);
      const r2 = centerOf(respOther.current, flow);

      p1.current?.setAttribute("d", curveBetween(you, mw));
      p2.current?.setAttribute("d", curveBetween(mw, dr));
      p3.current?.setAttribute("d", curveBetween(dr, tu));
      p4a.current?.setAttribute("d", curveBetween(tu, r1));
      p4b.current?.setAttribute("d", curveBetween(tu, r2));
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(flow);
    window.addEventListener("resize", draw);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", draw);
    };
  }, []);

  // Scroll choreography: pinned 3D stage + fanned case slides
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const slidesWrap = slidesRef.current;
    if (!section || !stage || !slidesWrap) return;

    const mm = gsap.matchMedia();
    let draggables: ReturnType<typeof makeDraggable> = [];

    mm.add(
      "(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "center center",
            end: "+=190%",
            pin: true,
            scrub: 0.6,
          },
          defaults: { ease: "power2.inOut" },
        });

        tl.from(".stage-desk", {
          rotationX: 48,
          scale: 0.72,
          yPercent: 14,
          duration: 1,
          transformOrigin: "50% 100%",
        })
          .from(".stage-phone.a", { xPercent: 170, rotation: 34, duration: 1 }, 0.35)
          .from(".stage-phone.b", { xPercent: -170, rotation: -34, duration: 1 }, 0.35)
          .from(".stage-desk .over", { clipPath: "inset(0 100% 0 0)", duration: 1, ease: "none" }, 1.5)
          .from(".stage-phone.a .over", { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "none" }, 1.5)
          .to(".stage-phone.b", { yPercent: -9, duration: 1 }, 1.5)
          .to(".stage-phone.a", { yPercent: 7, duration: 1 }, 1.5)
          .to({}, { duration: 0.35 });

        const slides = Array.from(slidesWrap.querySelectorAll(".slide")) as HTMLElement[];
        gsap.from(slides, {
          x: (i) =>
            slidesWrap.clientWidth / 2 -
            slides[i].offsetLeft -
            slides[i].offsetWidth / 2,
          rotation: (i) => (i - 3) * 9,
          ease: "none",
          scrollTrigger: {
            trigger: slidesWrap,
            start: "top 95%",
            end: "top 35%",
            scrub: 0.8,
          },
        });

        draggables = makeDraggable(slides, section);
      }
    );

    return () => {
      draggables.forEach((d) => d.kill());
      mm.revert();
    };
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = slug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "");
    if (!clean || busyRef.current) return;

    busyRef.current = true;
    const pkt = packetRef.current;

    if (isReducedMotion() || !pkt || !p1.current || !p2.current || !p3.current || !p4a.current) {
      setActiveNode("mw");
      setLiveLine("The middleware reads the slug and picks that tenant's database before any query runs.");
      window.setTimeout(() => {
        setActiveNode("drizzle");
        setLiveLine("Drizzle builds the query against that tenant's schema, not a shared table.");
      }, 900);
      window.setTimeout(() => {
        setActiveNode("turso");
        setLiveLine("Turso answers from that tenant's own database.");
      }, 1800);
      window.setTimeout(() => {
        setActiveNode("resp");
        setLiveLine("Another tenant's rows were never in scope.");
        setMineLog((prev) => [`${clean}.db -> 200 OK`, ...prev].slice(0, 3));
        setOtherLog((prev) => [`blocked (out of scope)`, ...prev].slice(0, 2));
      }, 2700);
      window.setTimeout(() => {
        setActiveNode("");
        setLiveLine(wazzra.idleLine);
        busyRef.current = false;
      }, 4300);
      return;
    }

    gsap.set(pkt, { opacity: 1 });
    const tl = gsap.timeline({
      onComplete: () => {
        window.setTimeout(() => {
          setActiveNode("");
          setLiveLine(wazzra.idleLine);
          busyRef.current = false;
        }, 1600);
      },
    });

    tl.call(() => {
      setActiveNode("you");
      setLiveLine("The middleware reads the slug and picks that tenant's database before any query runs.");
    })
      .to(pkt, {
        duration: 0.9,
        ease: "power2.inOut",
        motionPath: { path: p1.current, align: p1.current, alignOrigin: [0.5, 0.5] },
      })
      .call(() => setActiveNode("mw"))
      .fromTo(nodeMw.current, { scale: 1 }, { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1 })
      .call(() => {
        setActiveNode("drizzle");
        setLiveLine("Drizzle builds the query against that tenant's schema, not a shared table.");
      })
      .to(pkt, {
        duration: 0.6,
        ease: "power2.inOut",
        motionPath: { path: p2.current, align: p2.current, alignOrigin: [0.5, 0.5] },
      })
      .call(() => {
        setActiveNode("turso");
        setLiveLine("Turso answers from that tenant's own database.");
      })
      .to(pkt, {
        duration: 0.8,
        ease: "power2.inOut",
        motionPath: { path: p3.current, align: p3.current, alignOrigin: [0.5, 0.5] },
      })
      .call(() => {
        setActiveNode("resp");
        setLiveLine("Another tenant's rows were never in scope.");
      })
      .to(pkt, {
        duration: 0.8,
        ease: "power2.inOut",
        motionPath: { path: p4a.current, align: p4a.current, alignOrigin: [0.5, 0.5] },
      })
      .call(() => {
        setMineLog((prev) => [`${clean}.db -> 200 OK`, ...prev].slice(0, 3));
        setOtherLog((prev) => [`not in scope`, ...prev].slice(0, 2));
      })
      .to([respMine.current, respOther.current], {
        scale: 1.04,
        duration: 0.25,
        yoyo: true,
        repeat: 1,
      })
      .to(pkt, { opacity: 0, duration: 0.2 });
  };

  return (
    <section id="work" ref={sectionRef} className="sheet g-plum">
      <Rise />
      <div className="head head-big">
        <Title text={wazzra.title} fx="drop" className="title title-big" />
        <div className="head-side">
          <p>{wazzra.description}</p>
          <div className="links">
            <a className="btn btn-solid" href={wazzra.demoUrl} target="_blank" rel="noreferrer">
              {wazzra.demoLabel}
            </a>
            <a className="btn btn-line" href={`mailto:${me.email}?subject=Wazzra%20source%20code`}>
              {wazzra.codeLabel}
            </a>
          </div>
          <Stickers items={wazzra.stickers} />
        </div>
      </div>

      {/* 8.1.1 Pinned 3D Stage */}
      <div ref={stageRef} className="stage">
        <figure className="stage-desk">
          <div className="stage-desk-inner">
            <Pic
              n="wazzra-login"
              w={1800}
              h={1125}
              alt="Wazzra multi-tenant ERP sign-in screen"
            />
            <div className="over stage-over-desk" aria-hidden="true">
              <div className="typo-screen typo-plum">
                <span className="typo-kicker">wazzra / tenant workspace</span>
                <strong>One deployment, isolated per client</strong>
                <span className="typo-rule" />
                <div className="typo-bars">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <span className="typo-caption">
                  Authenticated workspace capture ready to drop in as public/work/wazzra-dashboard.webp
                </span>
              </div>
            </div>
          </div>
        </figure>

        <figure className="stage-phone a" aria-hidden="true">
          <div className="phone-screen typo-plum">
            <span className="typo-kicker">Sales</span>
            <strong>Mobile orders</strong>
            <span className="typo-rule" />
            <div className="phone-lines">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="over phone-screen typo-plum-alt">
            <span className="typo-kicker">Stock</span>
            <strong>Branch inventory</strong>
            <span className="typo-rule" />
            <div className="phone-lines">
              <span />
              <span />
              <span />
            </div>
          </div>
        </figure>

        <figure className="stage-phone b" aria-hidden="true">
          <div className="phone-screen typo-plum">
            <span className="typo-kicker">RBAC</span>
            <strong>Roles &amp; scopes</strong>
            <span className="typo-rule" />
            <div className="phone-lines">
              <span />
              <span />
              <span />
            </div>
          </div>
        </figure>
      </div>

      {/* 8.1.2 Interactive Tenant Routing Demo */}
      <div className="live">
        <div className="live-copy">
          <h3>{wazzra.demoHeading}</h3>
          <form onSubmit={handleSend} className="live-form">
            <label htmlFor="tenant-slug">Tenant slug</label>
            <div className="live-input-row">
              <input
                id="tenant-slug"
                type="text"
                maxLength={24}
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" className="btn-pink">
                Send it
              </button>
            </div>
          </form>
          <p className="live-status" aria-live="polite">
            {liveLine}
          </p>
          <p className="live-note">{wazzra.note}</p>
        </div>

        <div ref={flowRef} className="flow">
          <svg aria-hidden="true">
            <path ref={p1} id="p1" />
            <path ref={p2} id="p2" />
            <path ref={p3} id="p3" />
            <path ref={p4a} id="p4a" />
            <path ref={p4b} id="p4b" />
          </svg>
          <span ref={packetRef} className="flow-packet" aria-hidden="true" />

          <div
            ref={nodeYou}
            className={`node n-you ${activeNode === "you" ? "pulse" : ""}`}
          >
            You
          </div>
          <div
            ref={nodeMw}
            className={`node hot n-mw ${activeNode === "mw" ? "pulse" : ""}`}
          >
            Middleware
          </div>
          <div
            ref={respMine}
            className={`resp r-mine ${activeNode === "resp" ? "pulse" : ""}`}
          >
            <span>Your tenant</span>
            <ul>
              {mineLog.map((item, i) => (
                <li key={`${item}-${i}`}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            ref={nodeDrizzle}
            className={`node n-drizzle ${activeNode === "drizzle" ? "pulse" : ""}`}
          >
            Drizzle
          </div>
          <div
            ref={nodeTurso}
            className={`node n-turso ${activeNode === "turso" ? "pulse" : ""}`}
          >
            Turso
          </div>
          <div
            ref={respOther}
            className={`resp r-other ${activeNode === "resp" ? "pulse" : ""}`}
          >
            <span>Another tenant</span>
            <ul>
              {otherLog.map((item, i) => (
                <li key={`${item}-${i}`}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 8.1.3 Seven Case Slides */}
      <div ref={slidesRef} className="slides">
        {wazzra.slides.map((s, i) => (
          <figure key={s.caption} className="slide">
            <div className="slide-cover">
              <span className="slide-idx">0{i + 1}</span>
              <span className="slide-rule" />
              <p>{s.sub}</p>
            </div>
            <figcaption>{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
