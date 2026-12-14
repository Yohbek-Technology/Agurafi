"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const heroChecks = [
  "Web & Mobile Development",
  "Custom Marketing Solutions",
  "End-to-End Brand Building",
]

// 5 service cards — clean floating style (no fake browser chrome), like Yohbek
const showcaseCards = [
  {
    src: "/images/services/paid-ads.jpeg",
    label: "Paid Ads",
    // top-left cluster, behind
    style: "top-[30px] left-[10px] z-10 w-[220px] h-[148px] -rotate-[5deg]",
  },
  {
    src: "/images/services/social-media-management.jpeg",
    label: "Social Media",
    // top-left cluster, in front
    style: "top-[60px] left-[90px] z-20 w-[200px] h-[136px] rotate-[2deg]",
  },
  {
    src: "/images/services/branding.jpeg",
    label: "Branding",
    // top-right, elevated
    style: "top-[10px] right-[20px] z-30 w-[240px] h-[158px] rotate-[1deg]",
  },
  {
    src: "/images/services/web-dev.jpeg",
    label: "Web Development",
    // bottom-left cluster
    style: "bottom-[60px] left-[30px] z-20 w-[210px] h-[148px] -rotate-[2deg]",
  },
  {
    src: "/images/services/video-editing.jpeg",
    label: "Video Editing",
    // bottom-right, largest / front
    style: "bottom-[20px] right-[0px] z-40 w-[260px] h-[172px] rotate-[2deg]",
  },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #062622 0%, #04201c 55%, #031814 100%)" }}
    >
      {/* ── Top curved SVG mask — same concave bowl as Yohbek but inverted at top ── */}
      {/* This creates the dark section with a smooth concave cut at the very top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 z-20"
        style={{ lineHeight: 0 }}
      >
        <svg viewBox="0 0 1440 56" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          className="block w-full" style={{ height: 56 }}>
          {/* Concave arc: flat at center, curves down at the edges — fills with page bg color */}
          <path d="M0,0 C360,56 1080,56 1440,0 L1440,0 L0,0 Z" fill="#04201c" />
        </svg>
      </div>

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
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 lg:pt-44 pb-20 sm:pb-24 lg:pb-32">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-8">

          {/* LEFT */}
          <div className="flex flex-col text-left max-w-lg">
            <h1 className="font-heading text-[32px] sm:text-[40px] lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.12] text-foreground">
              We Build{" "}
              <span className="text-gradient-gold">Digital Solutions</span>
              <br />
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

          {/* RIGHT — Yohbek-style floating cards, no browser chrome */}
          <div className="relative hidden lg:block h-[460px]">
            {/* Soft glow behind composition */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20 blur-3xl"
              style={{ background: "radial-gradient(ellipse at 55% 50%, rgba(228,172,35,0.25), transparent 70%)" }}
            />

            {showcaseCards.map((card) => (
              <div
                key={card.label}
                className={`absolute overflow-hidden rounded-2xl border border-white/15 shadow-[0_16px_48px_rgba(0,0,0,0.6)] transition-all duration-500 hover:scale-[1.04] hover:z-50 group ${card.style}`}
              >
                <Image
                  src={card.src}
                  alt={card.label}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:blur-sm"
                  sizes="280px"
                />
                {/* Permanent subtle dark gradient at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Label — always visible at bottom */}
                <div className="absolute bottom-0 left-0 right-0 px-3 pb-2.5 pt-6 bg-gradient-to-t from-black/80 to-transparent">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                    {card.label}
                  </span>
                </div>

                {/* Hover: text typewriter reveal from left ── */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span
                    className="text-xs font-semibold text-white px-3 py-1.5 rounded-full overflow-hidden whitespace-nowrap"
                    style={{
                      background: "rgba(228,172,35,0.18)",
                      border: "1px solid rgba(228,172,35,0.4)",
                      backdropFilter: "blur(8px)",
                      animation: "typeReveal 0.5s steps(20, end) forwards",
                      maxWidth: "90%",
                    }}
                  >
                    {card.label}
                  </span>
                </div>
              </div>
            ))}

            {/* Floating metric card */}
            <div
              className="absolute bottom-6 left-4 z-50 rounded-2xl px-4 py-3.5 min-w-[148px] shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-md"
              style={{
                background: "linear-gradient(135deg, rgba(14,69,61,0.97) 0%, rgba(10,53,47,0.97) 100%)",
                border: "1px solid rgba(228,172,35,0.4)",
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

      {/* ── Bottom: Yohbek-exact two-curve divider ── */}
      {/*
        Yohbek shape: the dark section ends with TWO layered smooth arcs —
        a large outer concave arc (the section floor curving upward) and a
        slightly smaller inner arc sitting on top, creating the double-curve shadow effect.
        Both arcs use the NEXT section's bg color to cut into the dark background.
      */}
      <div
        aria-hidden="true"
        className="hero-curve-divider pointer-events-none relative z-10 w-full overflow-hidden"
        style={{ lineHeight: 0, marginTop: "-2px" }}
      >
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full"
          style={{ height: 120 }}
        >
          {/* Outer arc (shadow layer) — slightly deeper, offset dark */}
          <path
            d="M0,120 C480,20 960,20 1440,120 L1440,120 L0,120 Z"
            fill="rgba(0,0,0,0.25)"
          />
          {/* Inner arc — the actual next-section color filling up */}
          <path
            d="M0,120 C480,30 960,30 1440,120 L1440,120 L0,120 Z"
            fill="#031814"
          />
        </svg>
      </div>
    </section>
  )
}
