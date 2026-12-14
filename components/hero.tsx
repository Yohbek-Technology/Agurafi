"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const heroChecks = [
  "Web & Mobile Development",
  "Custom Marketing Solutions",
  "End-to-End Brand Building",
]

// 5 cards — large, overlapping diagonal cascade exactly like Yohbek
const showcaseCards = [
  {
    src: "/images/services/paid-ads.jpeg",
    label: "Paid Ads",
    // top-left, behind everything, slight tilt
    pos: "top-[20px] left-[0px]",
    size: "w-[280px] h-[185px]",
    rotate: "-rotate-[3deg]",
    z: "z-10",
  },
  {
    src: "/images/services/social-media-management.jpeg",
    label: "Social Media",
    // overlaps card 1 from the right, slightly lower
    pos: "top-[50px] left-[180px]",
    size: "w-[260px] h-[172px]",
    rotate: "rotate-[1deg]",
    z: "z-20",
  },
  {
    src: "/images/services/branding.jpeg",
    label: "Branding",
    // top-right, sits high, overlaps card 2
    pos: "top-[10px] right-[0px]",
    size: "w-[270px] h-[178px]",
    rotate: "rotate-[2deg]",
    z: "z-30",
  },
  {
    src: "/images/services/web-dev.jpeg",
    label: "Web Dev",
    // bottom-left, overlaps cards 1 and 2
    pos: "bottom-[30px] left-[60px]",
    size: "w-[280px] h-[180px]",
    rotate: "-rotate-[1deg]",
    z: "z-20",
  },
  {
    src: "/images/services/video-editing.jpeg",
    label: "Video Editing",
    // bottom-right, front, largest, overlaps card 3 & 4
    pos: "bottom-[10px] right-[0px]",
    size: "w-[300px] h-[195px]",
    rotate: "rotate-[1deg]",
    z: "z-40",
  },
]

export function Hero() {
  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #062622 0%, #04201c 55%, #031814 100%)" }}
      >
        {/* Dot-grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.15]"
          style={{
            backgroundImage: "radial-gradient(rgba(228,172,35,0.45) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage: "radial-gradient(ellipse 85% 70% at 50% 40%, black 10%, transparent 80%)",
          }}
        />
        {/* Ambient gold glow — top right */}
        <div
          className="pointer-events-none absolute -top-40 -right-20 z-0 h-[600px] w-[600px] rounded-full opacity-[0.13] blur-[120px]"
          style={{ background: "radial-gradient(circle, #e4ac23, transparent 65%)" }}
        />

        {/* ── Main content ── */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 lg:pt-44 pb-28 sm:pb-32 lg:pb-40">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-4">

            {/* LEFT */}
            <div className="flex flex-col text-left">
              <h1
                className="font-heading font-extrabold tracking-[-0.03em] leading-[1.1] text-foreground"
                style={{ fontSize: "clamp(36px, 4vw, 52px)" }}
              >
                We Build{" "}
                <span className="text-gradient-gold">Digital Solutions</span>{" "}
                That Move Businesses{" "}
                <span
                  style={{
                    textDecoration: "underline",
                    textDecorationColor: "#e4ac23",
                    textDecorationThickness: "3px",
                    textUnderlineOffset: "6px",
                  }}
                >
                  Forward.
                </span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed max-w-sm">
                We build innovative platforms that connect brands with their audience, making complex digital marketing feel practical, modern, and effortless.
              </p>

              {/* CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-[#c99116] px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(228,172,35,0.45)]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.09] hover:border-white/30"
                >
                  Start a Project
                </Link>
              </div>

              {/* Checkmark list */}
              <ul className="mt-6 flex flex-col gap-2">
                {heroChecks.map((check) => (
                  <li key={check} className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 shrink-0 text-primary" />
                    <span className="text-xs font-medium text-muted">{check}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* RIGHT — large overlapping diagonal cascade */}
            <div className="relative hidden lg:block" style={{ height: 460 }}>
              {/* Soft glow behind the whole stack */}
              <div
                className="absolute inset-0 pointer-events-none opacity-20 blur-3xl"
                style={{ background: "radial-gradient(ellipse at 55% 50%, rgba(228,172,35,0.3), transparent 65%)" }}
              />

              {showcaseCards.map((card) => (
                <div
                  key={card.label}
                  className={`absolute overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.65)] transition-all duration-500 hover:scale-[1.04] hover:z-50 group cursor-default ${card.pos} ${card.size} ${card.rotate} ${card.z}`}
                >
                  <Image
                    src={card.src}
                    alt={card.label}
                    fill
                    className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:blur-sm"
                    sizes="320px"
                  />
                  {/* Bottom label always visible */}
                  <div className="absolute bottom-0 left-0 right-0 px-3 pb-2.5 pt-8 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                      {card.label}
                    </span>
                  </div>

                  {/* Hover: typewriter text reveal left → right */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span
                      className="text-xs font-semibold text-white px-3 py-1.5 rounded-full whitespace-nowrap"
                      style={{
                        background: "rgba(228,172,35,0.2)",
                        border: "1px solid rgba(228,172,35,0.45)",
                        backdropFilter: "blur(8px)",
                        animation: "typeReveal 0.45s steps(18, end) forwards",
                      }}
                    >
                      {card.label}
                    </span>
                  </div>
                </div>
              ))}

              {/* Floating metric card */}
              <div
                className="absolute bottom-[80px] left-[20px] z-50 rounded-2xl px-4 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-md"
                style={{
                  background: "linear-gradient(135deg, rgba(14,69,61,0.97) 0%, rgba(10,53,47,0.97) 100%)",
                  border: "1px solid rgba(228,172,35,0.4)",
                  minWidth: 148,
                }}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="size-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-primary">Results</span>
                </div>
                <div className="font-heading text-2xl font-extrabold text-gradient-gold leading-none">6.8×</div>
                <div className="text-[10px] text-muted mt-0.5">Avg. ROAS Lift</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/*
        ══════════════════════════════════════════════════════════════
        YOHBEK-EXACT BOTTOM DIVIDER
        ══════════════════════════════════════════════════════════════
        Yohbek's hero bottom is NOT a wave.
        It is the dark section with its floor shaped as a large smooth
        elliptical concave arc — the bottom-left and bottom-right corners
        stay at the bottom, and the center rises up smoothly, like a wide
        shallow bowl turned upside-down. The lighter section below is
        visible inside that bowl cutout.

        Implementation:
        - The dark hero section ends flush
        - Below it we place an SVG that is the NEXT section's color (#031814)
          with a large circular arc path that exposes the dark hero color
          at the edges and fills with the next color in the center — creating
          the exact Yohbek concave transition.
      */}
      <div
        aria-hidden="true"
        className="hero-arc-divider pointer-events-none relative w-full overflow-hidden"
        style={{
          background: "#031814",   // next section colour — ticker strip
          lineHeight: 0,
          marginTop: "-2px",
        }}
      >
        {/* This SVG sits ON the next-section background (#031814).
            The path carves a large arc shape filled with the HERO colour,
            so the hero colour bleeds down in the edges and the next section
            shows through the center — exactly the Yohbek bowl. */}
        <svg
          viewBox="0 0 1440 100"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full"
          style={{ height: 100, display: "block" }}
        >
          {/* Large smooth single arc — hero dark colour at edges rising to nothing at center */}
          <path
            d="M0,0 L1440,0 C1440,0 1200,100 720,100 C240,100 0,0 0,0 Z"
            fill="#04201c"
          />
        </svg>
      </div>
    </>
  )
}
