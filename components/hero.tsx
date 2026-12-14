"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

const heroChecks = [
  "Web & Mobile Development",
  "Custom Software Solutions",
  "End-to-End Delivery",
]

const W = 370
const H = 210
const CHROME = 26

const cards = [
  {
    label: "Branding",
    src: "/images/services/branding.jpeg",
    top: 20, left: 220, width: W, height: H,
    z: 10, rotate: "0deg",
  },
  {
    label: "Social Media",
    src: "/images/services/social-media-management.jpeg",
    top: 60, left: 10, width: W, height: H + 100,
    z: 20, rotate: "-1deg",
  },
  {
    label: "Video Editing",
    src: "/images/services/video-editing.jpeg",
    top: 220, left: 200, width: W, height: H,
    z: 25, rotate: "0deg",
  },
  {
    label: "Paid Ads",
    src: "/images/services/paid-ads.jpeg",
    top: 350, left: 10, width: W, height: H,
    z: 15, rotate: "0deg",
  },
  {
    label: "Web Development",
    src: "/images/services/web-dev.jpeg",
    top: 380, left: 215, width: W, height: H + 20,
    z: 35, rotate: "1deg",
  },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(170deg, #062622 0%, #04201c 50%, #031814 100%)" }}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(rgba(228,172,35,0.5) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
          maskImage: "radial-gradient(ellipse 80% 65% at 50% 35%, black 10%, transparent 80%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 z-0 h-[550px] w-[550px] rounded-full opacity-[0.1] blur-[110px]"
        style={{ background: "radial-gradient(circle, #e4ac23, transparent 60%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-40 pb-40 lg:pb-52">
        <div className="grid grid-cols-1 items-start lg:grid-cols-[440px_1fr] gap-10 lg:gap-6">

          <div className="flex flex-col text-left justify-center" style={{ minHeight: 500 }}>
            <h1
              className="font-heading font-extrabold tracking-[-0.03em] leading-[1.1] text-foreground"
              style={{ fontSize: "clamp(32px, 3.4vw, 48px)" }}
            >
              We Build{" "}
              <span className="text-gradient-gold">Digital Solutions</span>
              <br />
              That{" "}
              <span className="text-gradient-gold">Move Businesses</span>{" "}
              Forward.
            </h1>

            <p className="mt-5 text-sm text-muted leading-relaxed" style={{ maxWidth: 350 }}>
              We build innovative platforms that connect businesses, customers, and
              partners, making complex digital marketing feel practical, modern, and
              effortless.
            </p>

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

            <div className="mt-5 flex items-center gap-x-5 flex-nowrap">
              {heroChecks.map((c) => (
                <span key={c} className="flex items-center gap-1.5 text-xs text-muted font-medium whitespace-nowrap">
                  <Check className="size-3 shrink-0 text-primary" />
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div
            className="relative hidden lg:block"
            style={{ height: 640, overflow: "visible" }}
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-20 blur-3xl"
              style={{ background: "radial-gradient(ellipse at 55% 45%, rgba(228,172,35,0.2), transparent 65%)" }}
            />

            {cards.map((card) => (
              <div
                key={card.label}
                className="absolute overflow-hidden rounded-xl shadow-[0_20px_56px_rgba(0,0,0,0.7)] transition-all duration-500 hover:scale-[1.03] group"
                style={{
                  top: card.top,
                  left: card.left,
                  width: card.width,
                  height: card.height,
                  zIndex: card.z,
                  transform: `rotate(${card.rotate})`,
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <div
                  className="flex shrink-0 items-center gap-1.5 px-3"
                  style={{
                    height: CHROME,
                    background: "rgba(255,255,255,0.95)",
                    borderBottom: "1px solid rgba(0,0,0,0.08)",
                  }}
                >
                  <span className="size-[9px] rounded-full bg-[#ff5f57]" />
                  <span className="size-[9px] rounded-full bg-[#febc2e]" />
                  <span className="size-[9px] rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-[10px] font-semibold tracking-tight truncate" style={{ color: "#1a1a1a" }}>
                    {card.label}
                  </span>
                </div>

                <div className="relative w-full" style={{ height: card.height - CHROME }}>
                  <Image
                    src={card.src}
                    alt={card.label}
                    fill
                    className="object-cover transition-all duration-500 group-hover:scale-[1.04] group-hover:blur-[2px]"
                    sizes="400px"
                  />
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

      <div
        aria-hidden="true"
        className="hero-arc-divider pointer-events-none absolute bottom-0 inset-x-0 z-20"
        style={{ lineHeight: 0 }}
      >
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: 120 }}
        >
          <path
            d="M0,120 C480,10 960,10 1440,120 L1440,120 L0,120 Z"
            fill="#031814"
          />
        </svg>
      </div>
    </section>
  )
}
