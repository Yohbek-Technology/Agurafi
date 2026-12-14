"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

const heroChecks = [
  "Web & Mobile Development",
  "Custom Software Solutions",
  "End-to-End Delivery",
]

/*
  Yohbek card layout — exact positions matching the screenshot:
  Card positions are absolute inside a 520×480 container.

  Row 1 (top): one large card top-center-right, one tall card top-right
  Row 2 (middle): two medium cards overlapping the row-1 cards
  Row 3 (bottom): one large wide card at bottom-right, most forward

  Each card has:
  - Colored dot indicator (top-left: ⬤ ⬤ ⬤ or just the site-name label)
  - Real screenshot image
  - White/light-colored chrome top bar (like a browser or app window)
*/
const cards = [
  {
    // top-left cluster — behind, tall mobile-style card
    label: "Social Media",
    src: "/images/services/social-media-management.jpeg",
    style: { top: 60, left: 0, width: 210, height: 260, zIndex: 10 },
    rotate: "-1deg",
    dotColor: "#e4ac23",
  },
  {
    // top-right large card — CBHI Platform equivalent (biggest top card)
    label: "Paid Ads",
    src: "/images/services/paid-ads.jpeg",
    style: { top: 0, left: 170, width: 340, height: 210, zIndex: 20 },
    rotate: "0deg",
    dotColor: "#e4ac23",
  },
  {
    // middle-left, overlaps top-left card — Feta|P Insurance equivalent
    label: "Branding",
    src: "/images/services/branding.jpeg",
    style: { top: 160, left: 60, width: 260, height: 160, zIndex: 30 },
    rotate: "0deg",
    dotColor: "#f5c94a",
  },
  {
    // middle-right, overlaps top-right — Awash Insurance equivalent
    label: "Video Editing",
    src: "/images/services/video-editing.jpeg",
    style: { top: 220, left: 180, width: 280, height: 170, zIndex: 25 },
    rotate: "0deg",
    dotColor: "#e4ac23",
  },
  {
    // bottom-right, largest, most forward — Kenema Pharmacy equivalent
    label: "Web Development",
    src: "/images/services/web-dev.jpeg",
    style: { top: 300, left: 220, width: 330, height: 185, zIndex: 40 },
    rotate: "0deg",
    dotColor: "#f5c94a",
  },
]

export function Hero() {
  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(170deg, #062622 0%, #04201c 50%, #031814 100%)",
        }}
      >
        {/* Subtle dot-grid */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.12]"
          style={{
            backgroundImage: "radial-gradient(rgba(228,172,35,0.5) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
            maskImage: "radial-gradient(ellipse 80% 65% at 50% 35%, black 10%, transparent 80%)",
          }}
        />
        {/* Ambient gold glow top-right */}
        <div
          className="pointer-events-none absolute -top-32 right-0 z-0 h-[550px] w-[550px] rounded-full opacity-[0.1] blur-[110px]"
          style={{ background: "radial-gradient(circle, #e4ac23, transparent 60%)" }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-40 pb-20 sm:pb-24 lg:pb-28">
          <div className="grid grid-cols-1 items-center lg:grid-cols-[420px_1fr] gap-8 lg:gap-4">

            {/* ── LEFT ── */}
            <div className="flex flex-col text-left">
              <h1
                className="font-heading font-extrabold tracking-[-0.03em] leading-[1.08] text-foreground whitespace-nowrap"
                style={{ fontSize: "clamp(32px, 3.4vw, 48px)" }}
              >
                We Build{" "}
                <span className="text-gradient-gold">Digital Solutions</span>
                <br />
                That{" "}
                <span className="text-gradient-gold">Move Businesses</span>{" "}
                Forward.
              </h1>

              <p className="mt-4 text-sm text-muted leading-relaxed max-w-[320px]">
                We build innovative platforms that connect businesses, customers, and
                partners, making complex digital workflows feel practical, modern, and
                effortless.
              </p>

              {/* CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-[#c99116] px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(228,172,35,0.45)]"
                >
                  Explore Our Services
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.09]"
                >
                  Start a Project
                </Link>
              </div>

              {/* Inline checkmarks */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                {heroChecks.map((c) => (
                  <span key={c} className="flex items-center gap-1.5 text-xs text-muted font-medium">
                    <Check className="size-3 shrink-0 text-primary" />
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* ── RIGHT — Yohbek exact card cascade ── */}
            <div className="relative hidden lg:block" style={{ height: 500 }}>
              {/* Soft glow behind stack */}
              <div
                className="absolute inset-0 pointer-events-none opacity-25 blur-3xl"
                style={{
                  background:
                    "radial-gradient(ellipse at 60% 45%, rgba(228,172,35,0.2), transparent 65%)",
                }}
              />

              {cards.map((card) => (
                <div
                  key={card.label}
                  className="absolute overflow-hidden rounded-xl border border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.6)] transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_20px_60px_rgba(0,0,0,0.7)] group"
                  style={{
                    top: card.style.top,
                    left: card.style.left,
                    width: card.style.width,
                    height: card.style.height,
                    zIndex: card.style.zIndex,
                    transform: `rotate(${card.rotate})`,
                  }}
                >
                  {/* Browser-style top chrome bar */}
                  <div
                    className="flex items-center gap-1.5 px-3 py-[7px] shrink-0"
                    style={{ background: "rgba(255,255,255,0.92)" }}
                  >
                    <span className="size-[9px] rounded-full bg-[#ff5f57]" />
                    <span className="size-[9px] rounded-full bg-[#febc2e]" />
                    <span className="size-[9px] rounded-full bg-[#28c840]" />
                    <span
                      className="ml-2 text-[10px] font-semibold"
                      style={{ color: "#1a1a1a" }}
                    >
                      {card.label}
                    </span>
                  </div>

                  {/* Screenshot */}
                  <div className="relative flex-1" style={{ height: card.style.height - 28 }}>
                    <Image
                      src={card.src}
                      alt={card.label}
                      fill
                      className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:blur-[2px]"
                      sizes="340px"
                    />
                    {/* Hover typewriter overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <span
                        className="text-xs font-bold text-white px-3 py-1.5 rounded-full whitespace-nowrap"
                        style={{
                          background: "rgba(228,172,35,0.22)",
                          border: "1px solid rgba(228,172,35,0.5)",
                          backdropFilter: "blur(8px)",
                          animation: "typeReveal 0.4s steps(16,end) forwards",
                        }}
                      >
                        {card.label}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/*
        ══════════════════════════════════════════════
        YOHBEK-EXACT BOTTOM DIVIDER
        ══════════════════════════════════════════════
        Yohbek: the page background (dark navy) is visible at the
        bottom-left and bottom-right corners, and the NEXT section's
        color (white/light in Yohbek, dark-green here) rises up as a
        large smooth elliptical arc from both sides meeting at the center.

        The SVG container sits against the NEXT section's background.
        Inside, we draw the HERO's dark color as a shape that covers the
        left and right edges, leaving the center open — so the next
        section shows through the center arc.
      */}
      <div
        aria-hidden="true"
        className="hero-arc-divider pointer-events-none relative w-full overflow-hidden"
        style={{ background: "#031814", lineHeight: 0, marginTop: "-1px" }}
      >
        <svg
          viewBox="0 0 1440 90"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full"
          style={{ height: 90, display: "block" }}
        >
          {/*
            Path: starts top-left (0,0), goes to top-right (1440,0),
            then curves DOWN to bottom-center (720,90) via a smooth cubic,
            then back up to top-left — filling the left+right "wings" with
            the hero colour. The center valley is the next section colour (#031814)
            already set as the div background.
          */}
          <path
            d="M0,0 C360,90 1080,90 1440,0 L1440,0 L0,0 Z"
            fill="#04201c"
          />
        </svg>
      </div>
    </>
  )
}
