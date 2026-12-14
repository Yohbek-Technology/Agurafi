"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { WaveDivider } from "@/components/wave-divider"

const heroChecks = [
  "Creative & Performance Campaigns",
  "Data-Driven Growth Strategy",
  "End-to-End Brand Building",
]

// 5 service images for the Yohbek-style stacked card composition
const showcaseCards = [
  { src: "/images/services/paid-ads.jpeg",                label: "Paid Ads",             w: 260, h: 170 },
  { src: "/images/services/social-media-management.jpeg", label: "Social Media",          w: 240, h: 160 },
  { src: "/images/services/branding.jpeg",                label: "Branding",             w: 250, h: 165 },
  { src: "/images/services/web-dev.jpeg",                 label: "Web Development",      w: 230, h: 150 },
  { src: "/images/services/video-editing.jpeg",           label: "Video Editing",        w: 220, h: 148 },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-0 sm:pt-36 lg:pt-44"
      style={{ background: "linear-gradient(160deg, #062622 0%, #04201c 55%, #031814 100%)" }}
    >
      {/* Dot-grid geometric overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.18]"
        style={{
          backgroundImage: "radial-gradient(rgba(228,172,35,0.4) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 90% 90% at 50% 40%, black 10%, transparent 80%)",
        }}
      />

      {/* Ambient gold glow — top right */}
      <div
        className="pointer-events-none absolute -top-40 -right-20 z-0 h-[700px] w-[700px] rounded-full opacity-[0.14] blur-[130px]"
        style={{ background: "radial-gradient(circle, #e4ac23, transparent 65%)" }}
      />
      {/* Ambient green glow — bottom left */}
      <div
        className="pointer-events-none absolute bottom-0 -left-24 z-0 h-[500px] w-[500px] rounded-full opacity-[0.12] blur-[110px]"
        style={{ background: "radial-gradient(circle, #10b981, transparent 65%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-6 pb-16 sm:pb-20 lg:pb-28">

          {/* ── LEFT: headline + text + CTAs + checkmarks ── */}
          <div className="flex flex-col text-left">

            <h1 className="font-heading text-[38px] sm:text-5xl lg:text-[52px] xl:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.1] text-foreground text-balance">
              Increase Your{" "}
              <span className="text-gradient-gold">Reach,</span>
              <br />
              Elevate Your Brand,
              <br />
              and Drive More{" "}
              <span
                className="relative inline-block"
                style={{
                  textDecoration: "underline",
                  textDecorationColor: "#e4ac23",
                  textDecorationThickness: "3px",
                  textUnderlineOffset: "7px",
                }}
              >
                Sales
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base sm:text-lg text-muted leading-relaxed">
              Agurafi empowers brands to grow through creative visuals, strategic marketing, and data-driven solutions that deliver measurable results.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary via-[#e5b128] to-[#c99116] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(228,172,35,0.45)]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.09] hover:border-white/30"
              >
                <span>Start a Project</span>
              </Link>
            </div>

            {/* Checkmark list */}
            <ul className="mt-7 flex flex-col gap-2.5">
              {heroChecks.map((check) => (
                <li key={check} className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-muted">{check}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ── RIGHT (desktop only): Yohbek-style stacked browser/card composition ── */}
          <div className="relative hidden lg:flex items-center justify-center h-[520px]">

            {/* Soft radial glow behind the whole composition */}
            <div
              className="absolute inset-0 rounded-3xl opacity-25 blur-3xl pointer-events-none"
              style={{ background: "radial-gradient(ellipse at 55% 45%, rgba(228,172,35,0.2), rgba(16,185,129,0.08) 55%, transparent 80%)" }}
            />

            {/* ── Card 1 — top-left, large, slight tilt ── */}
            <div
              className="absolute top-10 left-0 z-10 overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] border border-white/10 -rotate-3 hover:rotate-0 hover:scale-[1.03] transition-all duration-500"
              style={{ width: 258, height: 170 }}
            >
              {/* Fake browser chrome */}
              <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0d2e28]">
                <span className="size-2 rounded-full bg-[#ff5f57]" />
                <span className="size-2 rounded-full bg-[#febc2e]" />
                <span className="size-2 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-[9px] text-muted/50 truncate flex-1">agurafi.com / paid-ads</span>
              </div>
              <div className="relative" style={{ height: 136 }}>
                <Image src={showcaseCards[0].src} alt={showcaseCards[0].label} fill className="object-cover" sizes="258px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-2 left-3 text-[10px] font-bold uppercase tracking-widest text-primary">{showcaseCards[0].label}</span>
              </div>
            </div>

            {/* ── Card 2 — top-right ── */}
            <div
              className="absolute top-4 right-0 z-20 overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.55)] border border-white/10 rotate-2 hover:rotate-0 hover:scale-[1.03] transition-all duration-500"
              style={{ width: 230, height: 155 }}
            >
              <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0d2e28]">
                <span className="size-2 rounded-full bg-[#ff5f57]" />
                <span className="size-2 rounded-full bg-[#febc2e]" />
                <span className="size-2 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-[9px] text-muted/50 truncate flex-1">agurafi.com / social</span>
              </div>
              <div className="relative" style={{ height: 121 }}>
                <Image src={showcaseCards[1].src} alt={showcaseCards[1].label} fill className="object-cover" sizes="230px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-2 left-3 text-[10px] font-bold uppercase tracking-widest text-primary">{showcaseCards[1].label}</span>
              </div>
            </div>

            {/* ── Card 3 — center, largest, sits on top ── */}
            <div
              className="absolute top-[140px] left-[80px] z-30 overflow-hidden rounded-2xl shadow-[0_28px_80px_rgba(0,0,0,0.65)] border border-primary/20 hover:scale-[1.02] transition-all duration-500"
              style={{ width: 280, height: 185 }}
            >
              <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0d2e28]">
                <span className="size-2 rounded-full bg-[#ff5f57]" />
                <span className="size-2 rounded-full bg-[#febc2e]" />
                <span className="size-2 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-[9px] text-muted/50 truncate flex-1">agurafi.com / branding</span>
              </div>
              <div className="relative" style={{ height: 151 }}>
                <Image src={showcaseCards[2].src} alt={showcaseCards[2].label} fill className="object-cover" sizes="280px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-2 left-3 text-[10px] font-bold uppercase tracking-widest text-primary">{showcaseCards[2].label}</span>
              </div>
            </div>

            {/* ── Card 4 — bottom-right ── */}
            <div
              className="absolute bottom-14 right-4 z-20 overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/10 rotate-1 hover:rotate-0 hover:scale-[1.03] transition-all duration-500"
              style={{ width: 230, height: 150 }}
            >
              <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0d2e28]">
                <span className="size-2 rounded-full bg-[#ff5f57]" />
                <span className="size-2 rounded-full bg-[#28c840]" />
                <span className="size-2 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-[9px] text-muted/50 truncate flex-1">agurafi.com / web</span>
              </div>
              <div className="relative" style={{ height: 116 }}>
                <Image src={showcaseCards[3].src} alt={showcaseCards[3].label} fill className="object-cover" sizes="230px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-2 left-3 text-[10px] font-bold uppercase tracking-widest text-primary">{showcaseCards[3].label}</span>
              </div>
            </div>

            {/* ── Floating metric card — bottom-left ── */}
            <div
              className="absolute bottom-10 left-6 z-40 rounded-2xl px-5 py-4 min-w-[160px] shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-md"
              style={{
                background: "linear-gradient(135deg, rgba(14,69,61,0.95) 0%, rgba(10,53,47,0.95) 100%)",
                border: "1px solid rgba(228,172,35,0.35)",
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="size-1.5 rounded-full bg-accent animate-pulse" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-primary">Results</span>
              </div>
              <div className="font-heading text-2xl font-extrabold text-gradient-gold leading-none">6.8×</div>
              <div className="text-[11px] text-muted mt-1 leading-tight">Avg. ROAS Lift</div>
            </div>

            {/* ── Small "Video Editing" card — far right mid ── */}
            <div
              className="absolute top-[270px] right-2 z-25 overflow-hidden rounded-xl shadow-[0_16px_48px_rgba(0,0,0,0.5)] border border-white/10 -rotate-2 hover:rotate-0 hover:scale-[1.03] transition-all duration-500"
              style={{ width: 190, height: 128 }}
            >
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#0d2e28]">
                <span className="size-1.5 rounded-full bg-[#ff5f57]" />
                <span className="size-1.5 rounded-full bg-[#febc2e]" />
                <span className="size-1.5 rounded-full bg-[#28c840]" />
                <span className="ml-1.5 text-[8px] text-muted/50 truncate flex-1">agurafi.com / video</span>
              </div>
              <div className="relative" style={{ height: 96 }}>
                <Image src={showcaseCards[4].src} alt={showcaseCards[4].label} fill className="object-cover" sizes="190px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-2 left-2.5 text-[9px] font-bold uppercase tracking-widest text-primary">{showcaseCards[4].label}</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ── Wave divider with fade-up — transitions into the ticker section ── */}
      <div className="relative z-10">
        <WaveDivider fill="#031814" />
      </div>
    </section>
  )
}
