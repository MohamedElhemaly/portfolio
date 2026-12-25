"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { me, projects, type Ground } from "@/content/content";
import {
  DESK_ROT,
  type DeskMode,
  makeDraggable,
  pose,
  TAG_ROT,
} from "@/lib/motion";
import Pic from "./Pic";

gsap.registerPlugin(ScrollTrigger);

const GROUNDS: Ground[] =
  me.portraits.length > 1
    ? me.portraits.map((p) => p.ground)
    : ["sky", "sage"];

const WIN_POS = [
  { top: "31%", left: "3%" },
  { top: "49%", left: "14%" },
  { top: "28%", left: "26%" },
  { top: "28%", left: "56%" },
  { top: "33%", left: "75%" },
  { top: "53%", left: "61%" },
];

const TAG_POS = [
  { top: "24%", left: "4%" },
  { top: "79%", left: "34%" },
  { top: "69%", left: "86%" },
  { top: "68%", left: "4%" },
  { top: "86%", left: "57%" },
  { top: "25%", left: "84%" },
];

export default function Desk() {
  const deskRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const meRef = useRef<HTMLDivElement>(null);
  const meInRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const winRefs = useRef<(HTMLDivElement | null)[]>([]);
  const winFloatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tagRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tagFloatRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [mode, setMode] = useState<DeskMode>("scatter");
  const modeRef = useRef<DeskMode>("scatter");
  const [portraitIdx, setPortraitIdx] = useState(0);
  const [groundIdx, setGroundIdx] = useState(0);

  const hoverPausedRef = useRef(false);
  const orbitReadyAtRef = useRef(0);
  const orbitAngleRef = useRef(0);
  const draggedRecentlyRef = useRef(false);
  const idleTweensRef = useRef<gsap.core.Tween[]>([]);
  const reducedRef = useRef(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const applyMode = useCallback(
    (next: "scatter" | "orbit" | "line", instant = false) => {
      const desk = deskRef.current;
      if (!desk) return;
      const reduce = reducedRef.current || instant;

      if (next === "orbit") {
        orbitAngleRef.current = 0;
        orbitReadyAtRef.current = performance.now() + 1350;
      }

      winRefs.current.forEach((win, i) => {
        if (!win) return;
        const target = pose(next, i, desk, win, 0);
        gsap.to(win, {
          ...target,
          duration: reduce ? 0 : 1.1,
          ease: "expo.out",
          delay: reduce ? 0 : 0.035 * i,
          overwrite: true,
        });
      });

      tagRefs.current.forEach((tag, i) => {
        if (!tag) return;
        gsap.to(tag, {
          x: 0,
          y: 0,
          rotation: TAG_ROT[i] ?? 0,
          duration: reduce ? 0 : 1,
          ease: "expo.out",
          overwrite: true,
        });
      });
    },
    []
  );

  const handleModeClick = (next: "scatter" | "orbit" | "line") => {
    setMode(next);
    modeRef.current = next;
    applyMode(next);
  };

  const handlePortraitClick = () => {
    const meIn = meInRef.current;
    const reduce = reducedRef.current;
    setGroundIdx((prev) => (prev + 1) % GROUNDS.length);
    if (me.portraits.length > 1) {
      setPortraitIdx((prev) => (prev + 1) % me.portraits.length);
    }
    if (reduce || !meIn) return;

    const tl = gsap.timeline();
    tl.to(meIn, { scaleX: 0, duration: 0.17, ease: "power2.in" })
      .to(meIn, { scaleX: 1, duration: 0.7, ease: "elastic.out(1, 0.55)" }, "+=0.03");

    winFloatRefs.current.forEach((wf) => {
      if (!wf) return;
      gsap.fromTo(
        wf,
        { scale: 1 },
        { scale: 1.07, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out", overwrite: "auto" }
      );
    });
  };

  useEffect(() => {
    const desk = deskRef.current;
    const nameEl = nameRef.current;
    const meEl = meRef.current;
    const meInEl = meInRef.current;
    const footEl = footRef.current;
    if (!desk || !nameEl || !meEl || !meInEl || !footEl) return;

    const wins = winRefs.current.filter(Boolean) as HTMLDivElement[];
    const winFloats = winFloatRefs.current.filter(Boolean) as HTMLDivElement[];
    const tags = tagRefs.current.filter(Boolean) as HTMLDivElement[];
    const tagFloats = tagFloatRefs.current.filter(Boolean) as HTMLSpanElement[];

    // Apply scatter base pose immediately so no-motion & reduced-motion match final composition
    wins.forEach((win, i) => {
      gsap.set(win, { rotation: DESK_ROT[i] ?? 0, zIndex: i === 1 || i === 5 ? 24 : 6 + i });
    });
    tags.forEach((tag, i) => {
      gsap.set(tag, { rotation: TAG_ROT[i] ?? 0 });
    });

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = reduceQuery.matches;

    const draggables = makeDraggable([...wins, ...tags], desk, () => {
      draggedRecentlyRef.current = true;
      if (modeRef.current !== "free") {
        modeRef.current = "free";
        setMode("free");
      }
      window.setTimeout(() => {
        draggedRecentlyRef.current = false;
      }, 160);
    });

    const onResize = () => {
      const m = modeRef.current;
      if (m === "scatter" || m === "orbit" || m === "line") {
        applyMode(m, true);
      }
    };
    window.addEventListener("resize", onResize);

    if (reduceQuery.matches) {
      return () => {
        window.removeEventListener("resize", onResize);
        draggables.forEach((d) => d.kill());
      };
    }

    const ctx = gsap.context(() => {
      // 7.1 Entrance timeline
      const letters = nameEl.querySelectorAll(".l");
      const footItems = footEl.querySelectorAll(":scope > *");
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.from(
        letters,
        {
          yPercent: 130,
          rotation: () => gsap.utils.random(-35, 35),
          scale: 0.4,
          stagger: 0.045,
          duration: 1.1,
          ease: "back.out(1.7)",
        },
        0
      )
        .from(meInEl, { yPercent: 70, duration: 1.2 }, 0.15)
        .from(
          wins,
          {
            x: (i) => {
              const win = wins[i];
              return desk.clientWidth / 2 - win.offsetWidth / 2 - win.offsetLeft;
            },
            y: (i) => {
              const win = wins[i];
              return desk.clientHeight / 2 - win.offsetHeight / 2 - win.offsetTop;
            },
            scale: 0.15,
            rotation: 0,
            stagger: 0.07,
            duration: 1.2,
          },
          0.4
        )
        .from(
          footItems,
          {
            y: 40,
            opacity: 0,
            stagger: 0.08,
            duration: 0.7,
          },
          0.55
        )
        .from(
          tags,
          {
            scale: 0,
            stagger: 0.05,
            duration: 0.7,
            ease: "back.out(2)",
          },
          0.65
        );

      // 7.2 Idle float on inner wrappers so drag/mode never fight idle float
      idleTweensRef.current = winFloats.map((wf, i) =>
        gsap.to(wf, {
          y: -12 - (i % 3) * 5,
          rotation: i % 2 ? 1.4 : -1.4,
          duration: 2.3 + 0.23 * i,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: 1.5 + i * 0.1,
        })
      );

      // 7.4 Scrolling out
      gsap
        .timeline({
          scrollTrigger: {
            trigger: desk,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })
        .to(nameEl, { yPercent: 90, ease: "none" }, 0)
        .to(meEl, { yPercent: 16, ease: "none" }, 0)
        .to(footEl, { opacity: 0, ease: "none", duration: 0.2 }, 0);
    }, desk);

    // 7.3 Pointer parallax via quickTo
    const nameX = gsap.quickTo(nameEl, "x", { duration: 1.1, ease: "power3.out" });
    const portraitX = gsap.quickTo(meInEl, "x", { duration: 0.9, ease: "power3.out" });
    const winParallax = winFloats.map((wf, i) => ({
      k: 14 + (i % 4) * 9,
      x: gsap.quickTo(wf, "x", { duration: 0.9, ease: "power3.out" }),
      y: gsap.quickTo(wf, "yPercent", { duration: 0.9, ease: "power3.out" }),
    }));
    const tagParallax = tagFloats.map((tf, i) => ({
      k: 18 + (i % 4) * 8,
      x: gsap.quickTo(tf, "x", { duration: 0.9, ease: "power3.out" }),
      y: gsap.quickTo(tf, "y", { duration: 0.9, ease: "power3.out" }),
    }));

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      nameX(-(46 * nx));
      portraitX(24 * nx);
      winParallax.forEach((it) => {
        it.x(-nx * it.k * 1.6);
        it.y(-ny * (it.k * 0.14));
      });
      tagParallax.forEach((it) => {
        it.x(-nx * it.k * 1.6);
        it.y(-ny * it.k);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // 7.5 Continuous orbit spin (starts after 1350ms grace period, pauses on hover)
    let lastTime = performance.now();
    const orbitTick = () => {
      const now = performance.now();
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;
      if (
        modeRef.current === "orbit" &&
        !hoverPausedRef.current &&
        now >= orbitReadyAtRef.current
      ) {
        orbitAngleRef.current += 0.00034 * dt;
        winRefs.current.forEach((win, i) => {
          if (!win) return;
          const p = pose("orbit", i, desk, win, orbitAngleRef.current);
          gsap.set(win, p);
        });
      }
    };
    gsap.ticker.add(orbitTick);

    return () => {
      gsap.ticker.remove(orbitTick);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      draggables.forEach((d) => d.kill());
      idleTweensRef.current.forEach((t) => t.kill());
      ctx.revert();
    };
  }, [applyMode]);

  const portrait = me.portraits[portraitIdx] ?? me.portraits[0];
  const groundClass = `g-${GROUNDS[groundIdx]}`;

  return (
    <section id="top" ref={deskRef} className={`desk ${groundClass}`}>
      <h1 ref={nameRef} className="desk-name" aria-label={`${me.first} ${me.last}`}>
        <span className="word">
          {me.first.split("").map((ch, i) => (
            <span key={`f-${i}`} className="l">
              {ch}
            </span>
          ))}
        </span>
        <span className="word">
          {me.last.split("").map((ch, i) => (
            <span key={`l-${i}`} className="l">
              {ch}
            </span>
          ))}
        </span>
      </h1>

      <div ref={meRef} className="me">
        <div ref={meInRef} className="me-in">
          <div className="me-frame">
            <img
              src={portrait.src}
              width={portrait.w}
              height={portrait.h}
              alt={portrait.alt}
              draggable={false}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
          <button
            type="button"
            className="me-hit"
            onClick={handlePortraitClick}
            aria-label="Tap portrait to change hero ground colour"
          />
        </div>
      </div>

      {projects.map((p, i) => (
        <div
          key={p.id}
          ref={(el) => {
            winRefs.current[i] = el;
          }}
          className={`win win-${i + 1}`}
          style={{ top: WIN_POS[i].top, left: WIN_POS[i].left }}
          onPointerEnter={() => {
            hoverPausedRef.current = true;
          }}
          onPointerLeave={() => {
            hoverPausedRef.current = false;
          }}
        >
          <div
            ref={(el) => {
              winFloatRefs.current[i] = el;
            }}
            className="win-float"
          >
            <a
              href={p.href}
              className={`win-in t-${p.tone}`}
              draggable={false}
              onClick={(e) => {
                if (draggedRecentlyRef.current) e.preventDefault();
              }}
            >
              <div className="win-media">
                {p.img ? (
                  <Pic n={p.img} w={p.w} h={p.h} alt={`${p.name} preview`} eager={i < 3} />
                ) : (
                  <div className="win-cover" aria-hidden="true">
                    <span className="win-cover-sub">{p.coverSub}</span>
                    <span className="win-cover-rule" />
                    <span className="win-cover-bars">
                      <i />
                      <i />
                    </span>
                  </div>
                )}
              </div>
              <span className="win-name">{p.name}</span>
            </a>
          </div>
        </div>
      ))}

      {me.tools.map((tool, i) => (
        <div
          key={tool}
          ref={(el) => {
            tagRefs.current[i] = el;
          }}
          className={`tag tag-${i + 1}`}
          style={{ top: TAG_POS[i].top, left: TAG_POS[i].left }}
          onPointerEnter={() => {
            hoverPausedRef.current = true;
          }}
          onPointerLeave={() => {
            hoverPausedRef.current = false;
          }}
        >
          <span
            ref={(el) => {
              tagFloatRefs.current[i] = el;
            }}
            className="tag-in"
          >
            {tool}
          </span>
        </div>
      ))}

      <div ref={footRef} className="desk-foot">
        <div className="desk-copy">
          <p>{me.line}</p>
          <div className="links">
            <a className="btn btn-solid" href="#work">
              See the work
            </a>
            <a className="btn btn-line" href={me.cv} download>
              Download CV
            </a>
          </div>
        </div>

        <div className="modes" role="group" aria-label="Window arrangement">
          <button
            type="button"
            aria-pressed={mode === "scatter"}
            onClick={() => handleModeClick("scatter")}
          >
            Scatter
          </button>
          <button
            type="button"
            aria-pressed={mode === "orbit"}
            onClick={() => handleModeClick("orbit")}
          >
            Orbit
          </button>
          <button
            type="button"
            aria-pressed={mode === "line"}
            onClick={() => handleModeClick("line")}
          >
            Line up
          </button>
        </div>
      </div>
    </section>
  );
}
