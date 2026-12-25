"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { reportsMeta, reportStops, type ReportStop } from "@/content/content";
import Rise from "./Rise";
import Title from "./Title";
import Stickers from "./Stickers";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

function StopExcerpt({ kind }: { kind: ReportStop["kind"] }) {
  switch (kind) {
    case "scope":
      return (
        <div className="doc-scope">
          <div>
            <span>in scope</span>
            <i className="redact" />
            <i className="redact short" />
            <i className="redact" />
          </div>
          <div>
            <span>out of scope</span>
            <i className="redact" />
            <i className="redact short" />
            <i className="redact" />
          </div>
        </div>
      );
    case "method":
      return (
        <ul className="doc-list">
          <li>✓ Passive reconnaissance &amp; documentation review</li>
          <li>✓ Configuration &amp; baseline verification</li>
          <li>✓ Active testing within signed scope</li>
          <li>✓ Retest &amp; evidence cross-check</li>
        </ul>
      );
    case "findings":
      return (
        <div className="doc-table">
          <div className="doc-tr doc-th">
            <span>ID</span>
            <span>Severity</span>
            <span>Finding</span>
            <span>Owner</span>
          </div>
          <div className="doc-tr">
            <span>F-01</span>
            <span>High</span>
            <i className="redact" />
            <i className="redact short" />
          </div>
          <div className="doc-tr">
            <span>F-02</span>
            <span>Med</span>
            <i className="redact" />
            <i className="redact short" />
          </div>
          <div className="doc-tr">
            <span>F-03</span>
            <span>Low</span>
            <i className="redact" />
            <i className="redact short" />
          </div>
        </div>
      );
    case "controls":
      return (
        <div className="doc-chips">
          <span className="st-verified">VERIFIED</span>
          <span className="st-reported">REPORTED</span>
          <span className="st-gap">GAP</span>
          <span className="st-unknown">UNKNOWN</span>
        </div>
      );
    case "ir":
      return (
        <div className="doc-chain">
          <span>Detect</span>
          <span>On-call</span>
          <span>Lead</span>
          <span>Legal</span>
          <span>Exec</span>
        </div>
      );
    case "backup":
      return (
        <div className="doc-table doc-3">
          <div className="doc-tr doc-th">
            <span>Target</span>
            <span>Cadence</span>
            <span>Last restore</span>
          </div>
          <div className="doc-tr">
            <i className="redact short" />
            <span>Nightly</span>
            <span>Tested</span>
          </div>
          <div className="doc-tr">
            <i className="redact short" />
            <span>Weekly</span>
            <span>Tested</span>
          </div>
          <div className="doc-tr">
            <i className="redact short" />
            <span>Off-site</span>
            <span>Scheduled</span>
          </div>
        </div>
      );
    case "a11y":
      return (
        <ul className="doc-list doc-a11y">
          <li>
            <b className="dot high" /> Contrast below target on button label
          </li>
          <li>
            <b className="dot med" /> Missing accessible name on icon control
          </li>
          <li>
            <b className="dot low" /> Heading order skips one level
          </li>
        </ul>
      );
    case "evidence":
      return (
        <ul className="doc-list doc-ev">
          <li>
            <span>E-01</span> <i className="redact" />
          </li>
          <li>
            <span>E-02</span> <i className="redact short" />
          </li>
          <li>
            <span>E-03</span> <i className="redact" />
          </li>
          <li>
            <span>E-04</span> <i className="redact" />
          </li>
          <li>
            <span>E-05</span> <i className="redact short" />
          </li>
        </ul>
      );
  }
}

export default function Reports() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pinEl = pinRef.current;
    const track = trackRef.current;
    const route = routeRef.current;
    const plane = planeRef.current;
    if (!pinEl || !track || !route || !plane) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
      () => {
        const drawRoute = () => {
          const head = track.querySelector(".head") as HTMLElement | null;
          if (!head) return;
          const x0 = head.offsetLeft + head.offsetWidth;
          const span = Math.max(track.scrollWidth - x0, 600);
          const H = track.clientHeight || window.innerHeight;
          let d = `M${x0},${0.86 * H}`;
          for (let i = 0; i < 11; i++) {
            const a = x0 + (span / 11) * i;
            const b = x0 + (span / 11) * (i + 1);
            const y1 = H * (i % 2 ? 0.14 : 0.86);
            const y2 = H * (i % 2 ? 0.86 : 0.14);
            d += ` C${a + span / 22},${y1} ${b - span / 22},${y2} ${b},${y2}`;
          }
          route.setAttribute("d", d);
        };

        drawRoute();
        ScrollTrigger.addEventListener("refreshInit", drawRoute);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: () => `+=${Math.max(track.scrollWidth - window.innerWidth, 100)}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
          defaults: { ease: "none", duration: 1 },
        });

        tl.to(
          track,
          { x: () => -Math.max(track.scrollWidth - window.innerWidth, 0) },
          0
        ).fromTo(
          plane,
          {
            motionPath: {
              path: route,
              align: route,
              alignOrigin: [0.5, 0.5],
              autoRotate: 45,
              start: 0,
              end: 0.06,
            },
          },
          {
            motionPath: {
              path: route,
              align: route,
              alignOrigin: [0.5, 0.5],
              autoRotate: 45,
              start: 0.06,
              end: 0.97,
            },
            immediateRender: false,
          },
          0
        );

        const stops = gsap.utils.toArray<HTMLElement>(track.querySelectorAll(".stop"));
        stops.forEach((stop, i) => {
          gsap.fromTo(
            stop,
            { rotation: i % 2 ? 9 : -9 },
            {
              rotation: i % 2 ? -3 : 3,
              ease: "none",
              scrollTrigger: {
                trigger: stop,
                containerAnimation: tl,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", drawRoute);
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="reports" className="sheet g-teal">
      <Rise />
      <div ref={pinRef} className="tv-pin">
        <div ref={trackRef} className="track">
          <svg className="route" aria-hidden="true">
            <path ref={routeRef} id="route" />
          </svg>
          <div ref={planeRef} className="plane" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="76" height="76">
              <path d="M21 3L3 10.5l7.5 2.5L13 20.5 21 3z" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="head">
            <Title text={reportsMeta.title} fx="skid" />
            <div className="head-side">
              <p>{reportsMeta.description}</p>
              <Stickers items={reportsMeta.stickers} />
            </div>
          </div>

          {reportStops.map((stop, i) => (
            <figure key={stop.id} className={`stop ${i % 2 ? "low" : ""}`}>
              <div className="stop-body">
                <span className="stop-num">0{i + 1}</span>
                <p className="stop-line">{stop.line}</p>
                <StopExcerpt kind={stop.kind} />
              </div>
              <figcaption>{stop.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
