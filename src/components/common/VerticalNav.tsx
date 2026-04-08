"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BIRD_SIZE = 32;
const HALF_BIRD = BIRD_SIZE / 2;
const MAX_RADIUS = 110;
const SECTION_GAP = 80; // px — must match h-20

const sections = [
  { id: "home",     label: "Hero Page" },
  { id: "about",    label: "About Me"  },
  { id: "shyne",    label: "Shyne"     },
  { id: "journey",  label: "Journey"  },
  { id: "work",     label: "Works"    },
  { id: "contact",  label: "Contact"  },
];

export default function VerticalNav() {
  const [activeSection, setActiveSection] = useState("home");
  const [isDragging, setIsDragging]       = useState(false);
  const [dragTarget, setDragTarget]       = useState<string | null>(null);
  // birdPos = offset from dot center
  const [birdPos, setBirdPos]             = useState({ x: 0, y: 0 });
  // showLabel: flash the active section label for 1.2s on section change
  const [showLabel, setShowLabel]         = useState(false);

  const mouseStart   = useRef({ x: 0, y: 0 });
  const labelTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ─── Scroll-spy ─── */
  useEffect(() => {
    const onScroll = () => {
      const sp = window.scrollY + 350;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && sp >= el.offsetTop && sp < el.offsetTop + el.offsetHeight) {
          setActiveSection(prev => {
            if (prev !== s.id) {
              // Flash label for 1.2 s on section change
              setShowLabel(true);
              if (labelTimeout.current) clearTimeout(labelTimeout.current);
              labelTimeout.current = setTimeout(() => setShowLabel(false), 1200);
            }
            return s.id;
          });
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ─── Drag logic (native mouse events for precision) ─── */
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    mouseStart.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  }, []);

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    let dx = e.clientX - mouseStart.current.x;
    let dy = e.clientY - mouseStart.current.y;

    // Clamp to circle
    const dist = Math.hypot(dx, dy);
    if (dist > MAX_RADIUS) {
      const a = Math.atan2(dy, dx);
      dx = Math.cos(a) * MAX_RADIUS;
      dy = Math.sin(a) * MAX_RADIUS;
    }

    setBirdPos({ x: dx, y: dy });

    // Target: pull UP (dy < 0) → aim DOWN (next), pull DOWN → aim UP (prev)
    const ci = sections.findIndex(s => s.id === activeSection);
    const jumps = Math.floor(dist / 50);
    let ti = ci;
    if (dy < -15) ti = Math.min(ci + jumps, sections.length - 1);
    else if (dy > 15) ti = Math.max(ci - jumps, 0);
    setDragTarget(sections[ti]?.id ?? null);
  }, [isDragging, activeSection]);

  const onMouseUp = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragTarget && dragTarget !== activeSection) {
      document.getElementById(dragTarget)?.scrollIntoView({ behavior: "smooth" });
      setActiveSection(dragTarget);
      // Flash label after landing
      setShowLabel(true);
      if (labelTimeout.current) clearTimeout(labelTimeout.current);
      labelTimeout.current = setTimeout(() => setShowLabel(false), 1200);
    }
    setDragTarget(null);
    setBirdPos({ x: 0, y: 0 });
  }, [isDragging, dragTarget, activeSection]);

  useEffect(() => {
    if (!isDragging) return;
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup",   onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup",   onMouseUp);
    };
  }, [isDragging, onMouseMove, onMouseUp]);

  /* ─── Parabola path (all coords relative to active dot center = 0,0) ─── */
  const parabola = (() => {
    if (!dragTarget || !isDragging) return "";
    const ci = sections.findIndex(s => s.id === activeSection);
    const ti = sections.findIndex(s => s.id === dragTarget);
    const endY = (ti - ci) * SECTION_GAP;

    // Start from bird center, end at target dot center
    const sx = birdPos.x, sy = birdPos.y;
    const ex = 0,          ey = endY;
    const arch  = Math.max(80, Math.abs(endY) * 0.7);
    const cx    = -arch + Math.min(0, sx * 1.4);
    const cy    = endY / 2;
    return `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`;
  })();

  return (
    <div className="fixed right-10 top-1/2 -translate-y-1/2 z-[100] hidden xl:flex flex-col items-center select-none pointer-events-none">
      {/* Thin static track */}
      <div className="absolute top-0 bottom-0 w-[1px] bg-zinc-900 rounded-full" />

      <div className="flex flex-col h-[480px] relative">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          const isTarget = dragTarget === section.id;
          const ci = sections.findIndex(s => s.id === activeSection);
          const ti = sections.findIndex(s => s.id === dragTarget);

          return (
            <div
              key={section.id}
              className="relative h-20 w-10 flex items-center justify-center"
            >
              {/* Label */}
              <AnimatePresence>
                {/* Show label: only while dragging (target), or briefly after section change */}
                {(isTarget || (isActive && showLabel)) && (

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: -55 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="absolute right-full pointer-events-none whitespace-nowrap"
                  >
                    <div className={`bg-zinc-950/95 border px-5 py-3 rounded-2xl shadow-2xl transition-all
                      ${isTarget
                        ? "border-purple-600 shadow-[0_0_20px_#a855f7]"
                        : "border-white/10"}`}>
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-100 italic">
                        {section.label}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── STATIC DOT ── */}
              <div className={`w-3 h-3 rounded-full border transition-all z-10
                ${isTarget
                  ? "bg-purple-900/60 scale-125 border-purple-500/60"
                  : "bg-zinc-900 border-white/10"}`}
              />

              {/* ── SLINGSHOT SYSTEM (only on active dot) ── */}
              {isActive && (
                /*
                 * Zero-size anchor div pinned EXACTLY to dot center.
                 * Both the SVG and the bird div are children of this anchor,
                 * so they share the same origin (0,0) = dot center.
                 */
                <div
                  className="absolute pointer-events-none"
                  style={{ left: "50%", top: "50%", width: 0, height: 0 }}
                >
                  {/* ── SVG: string + trajectory + target marker ── */}
                  <svg
                    style={{ overflow: "visible", position: "absolute", width: 0, height: 0 }}
                    className="pointer-events-none z-10"
                  >
                    {/* Elastic string: origin (dot center) → bird center */}
                    {isDragging && (
                      <line
                        x1={0} y1={0}
                        x2={birdPos.x} y2={birdPos.y}
                        stroke="#7c3aed"
                        strokeWidth={4}
                        strokeLinecap="round"
                        opacity={0.9}
                      />
                    )}

                    {/* Parabolic trajectory: bird → target dot */}
                    {isDragging && dragTarget && (
                      <path
                        d={parabola}
                        fill="none"
                        stroke="#a855f7"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        opacity={0.75}
                      />
                    )}

                    {/* Target indicator */}
                    {isDragging && dragTarget && (
                      <circle
                        cx={0}
                        cy={(ti - ci) * SECTION_GAP}
                        r={5}
                        fill="#a855f7"
                        opacity={0.9}
                      />
                    )}
                  </svg>

                  {/* ── BIRD ──
                      Positioned relative to the same anchor (0,0 = dot center).
                      Bird visual center = (birdPos.x, birdPos.y) in anchor space.
                      So we shift by (-HALF_BIRD, -HALF_BIRD) to center the div.
                  */}
                  <motion.div
                    onMouseDown={onMouseDown}
                    animate={{
                      x: birdPos.x,
                      y: birdPos.y,
                    }}
                    transition={isDragging 
                      ? { type: "tween", duration: 0 } // Direct follow
                      : { type: "tween", ease: "circOut", duration: 0.45 } // Buttery settle
                    }
                    style={{
                      position:        "absolute",
                      width:           BIRD_SIZE,
                      height:          BIRD_SIZE,
                      borderRadius:    "10px", // Fixed shape
                      // Center offset
                      marginLeft:      -HALF_BIRD,
                      marginTop:       -HALF_BIRD,
                      backgroundColor: "#a855f7",
                      boxShadow:       "0 0 35px rgba(168,85,247,1)",
                      border:          "2px solid rgba(255,255,255,0.4)",
                      display:         "flex",
                      alignItems:      "center",
                      justifyContent:  "center",
                      zIndex:          20,
                      cursor:          isDragging ? "grabbing" : "grab",
                      pointerEvents:   "auto",
                      userSelect:      "none",
                    }}
                  >
                    <div className="flex gap-[3px]">
                      <div className="w-[3px] h-[3px] bg-white rounded-full" />
                      <div className="w-[3px] h-[3px] bg-white rounded-full" />
                    </div>
                  </motion.div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
