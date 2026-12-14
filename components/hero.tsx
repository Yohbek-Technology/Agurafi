"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

const heroChecks = [
  "Web & Mobile Development",
  "Custom Software Solutions",
  "End-to-End Delivery",
]

const CARD_W = 300
const CARD_H_TALL = 195
const CARD_H_SHORT = 170
const CHROME_H = 28

const cards = [
  {
    label: "Social Media",
    src: "/images/services/social-media-management.jpeg",
    top: 20, left: 0, width: CARD_W, height: CARD_H_TALL, z: 20,
    rotate: "-1deg",
  },
  {
    label: "Paid Ads",
    src: "/images/services/paid-ads.jpeg",
    top: 230, left: 0, width: CARD_W, height: CARD_H_SHORT, z: 15,
    rotate: "0deg",
  },
  {
    label: "Branding",
    src: "/images/services/branding.jpeg",
    top: 0, left: CARD_W - 40, width: CARD_W, height: CARD_H_TALL, z: 10,
    rotate: "0deg",
  },
  {
    label: "Video Editing",
    src: "/images/services/video-editing.jpeg",
    top: 210, left: CARD_W - 20, width: CARD_W, height: CARD_H_SHORT, z: 25,
    rotate: "0deg",
  },
  {
    label: "Web Development",
    src: "/images/services/web-dev.jpeg",
    top: 390, left: CARD_W - 10, width: CARD_W, height: CARD_H_TALL, z: 35,
    rotate: "1deg",
  },
]

const CONTAINER_H = 620

export function Hero() {
  return (
    <>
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

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-40 pb-20 lg:pb-28">
          <div className="grid grid-cols-1 items-center lg:grid-cols-2 gap-10 lg:gap-8">

            <div className="flex flex-col text-left">
              <h1
                className="font-heading font-extrabold tracking-[-0.03em] leading-[1.1] text-foreground"
                style={{ fontSize: "clamp(30px, 3.2vw, 46px)" }}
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

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                {heroChecks.map((c) => (
                  <span key={c} className="flex items-center gap-1.5 text-xs text-muted font-medium">
                    <Check className="size-3 shrink-0 text-primary" />
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block" style={{ height: CONTAINER_H }}>
              <div
                className="absolute inset-0 pointer-events-none opacity-20 blur-3xl"
                style={{ background: "radial-gradient(ellipse at 55% 50%, rgba(228,172,35,0.2), transparent 65%)" }}
              />

              {cards.map((card) => (
                <div
                  key={card.label}
                  className="absolute overflow-hidden rounded-xl shadow-[0_16px_48px_rgba(0,0,0,0.65)] transition-all duration-500 hover:scale-[1.03] group"
                  style={{
                    top: card.top,
                    left: card.left,
                    width: card.width,
                    height: card.height,
                    zIndex: card.z,
                    transform: `rotate(${card.rotate})`,
                    border: "1px solid rgba(255,255,255,0.18)",
                  }}
                >
                  <div
                    className="flex items-center gap-1.5 px-3 shrink-0"
                    style={{
                      height: CHROME_H,
                      background: "rgba(255,255,255,0.93)",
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

                  <div className="relative" style={{ height: card.height - CHROME_H }}>
                    <Image
                      src={card.src}
                      alt={card.label}
                      fill
                      className="object-cover transition-all duration-500 group-hover:scale-[1.04] group-hover:blur-[2px]"
                      sizes="300px"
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
      </section>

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
          <path
            d="M0,0 C360,90 1080,90 1440,0 L1440,0 L0,0 Z"
            fill="#04201c"
          />
        </svg>
      </div>
    </>
  )
}
