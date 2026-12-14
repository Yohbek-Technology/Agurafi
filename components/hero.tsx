"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { partnerLogos } from "@/lib/data"

const heroTrustedLogos = [
  partnerLogos[0],  // Yegna Trading
  partnerLogos[3],  // Willy
  partnerLogos[6],  // Gedion Advertising
  partnerLogos[9],  // Prime Real Estate
  partnerLogos[2],  // Mela Express Delivery
  partnerLogos[11], // Allure Essence
]

const heroDisplayStats = [
  { value: "3+", label: "Years of Experience" },
  { value: "10+", label: "Specialists on Team" },
  { value: "60+", label: "Industries Served" },
]

const floatMetrics = [
  { value: "6.8×", label: "Avg. ROAS Lift" },
  { value: "98%", label: "Client Retention" },
  { value: "120+", label: "Brands Grown" },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-0 sm:pt-36 lg:pt-40"
    >
      {/* Background: rich dark gradient */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "linear-gradient(160deg, #062622 0%, #04201c 55%, #031814 100%)",
        }}
      />

      {/* Dot-grid geometric overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(rgba(228,172,35,0.35) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
        }}
      />

      {/* Ambient gold glow top-right */}
      <div
        className="pointer-events-none absolute -top-32 right-0 z-0 h-[600px] w-[600px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8 pb-16 sm:pb-20 lg:pb-24">

          {/* Left: headline + text + CTAs */}
          <div className="flex flex-col text-left">
            {/* Badge */}
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5">
              <span className="size-1.5 rounded-full bg-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                Digital Marketing Agency — Ethiopia
              </span>
            </div>

            <h1 className="font-heading text-[38px] sm:text-5xl lg:text-[52px] xl:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.1] text-foreground text-balance">
              Increase Your{" "}
              <span className="text-gradient-gold">Reach,</span>
              <br />
              Elevate Your Brand,
              <br />
              and Drive More Sales
            </h1>

            <p className="mt-5 max-w-lg text-base sm:text-lg text-muted leading-relaxed">
              Agurafi empowers brands to grow through creative visuals, strategic marketing, and data-driven solutions that deliver measurable results.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary via-[#e5b128] to-[#c99116] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(228,172,35,0.45)]"
              >
                <span>View Our Services</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.09] hover:border-white/30"
              >
                <span>Contact Us</span>
              </Link>
            </div>

            {/* Stat pills */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {heroDisplayStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-md transition-all duration-200 hover:border-primary/40 hover:bg-white/[0.08]"
                >
                  <span className="font-heading text-sm font-extrabold text-accent">{stat.value}</span>
                  <span className="text-[11px] text-muted font-medium">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Trusted logos strip */}
            <div className="mt-8 pt-6 border-t border-white/10 max-w-lg">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/80 mb-3.5">
                Trusted by Businesses Across Industries
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {heroTrustedLogos.map((partner) => (
                  <div
                    key={partner.name}
                    title={partner.name}
                    className="flex h-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1 opacity-80 backdrop-blur-md transition-all duration-200 hover:opacity-100 hover:border-primary/50 hover:bg-white/[0.12]"
                  >
                    <Image
                      src={partner.imageSrc}
                      alt={partner.name}
                      width={110}
                      height={32}
                      style={{ width: "auto" }}
                      className="max-h-5 w-auto max-w-[90px] object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: floating metrics card composition */}
          <div className="relative hidden lg:flex items-center justify-center h-[480px]">
            {/* Large geometric backdrop ring */}
            <div
              className="absolute size-80 rounded-full border border-primary/15"
              style={{ background: "radial-gradient(circle, rgba(228,172,35,0.06) 0%, transparent 70%)" }}
            />
            <div className="absolute size-64 rounded-full border border-primary/10" />

            {/* Central emblem */}
            <div className="relative z-10 flex flex-col items-center justify-center size-44 rounded-full border border-primary/40 bg-gradient-to-br from-[#0c3832] to-[#041c18] shadow-[0_0_60px_rgba(228,172,35,0.2)]">
              <span className="font-heading text-4xl font-black text-gradient-gold">AG</span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.25em] text-muted">Agurafi</span>
            </div>

            {/* Floating metric cards */}
            {floatMetrics.map((m, i) => {
              const positions = [
                "top-6 right-8",
                "bottom-10 right-4",
                "top-1/2 -translate-y-1/2 -left-4",
              ]
              return (
                <div
                  key={m.label}
                  className={`absolute ${positions[i]} glass-card rounded-xl px-4 py-3 min-w-[110px] text-center`}
                >
                  <div className="font-heading text-2xl font-extrabold text-gradient-gold">{m.value}</div>
                  <div className="mt-0.5 text-[10px] font-medium text-muted">{m.label}</div>
                </div>
              )
            })}

            {/* Gold orbit arc */}
            <svg
              className="pointer-events-none absolute inset-0 size-full"
              viewBox="0 0 400 480"
              fill="none"
              aria-hidden="true"
            >
              <ellipse
                cx="200"
                cy="240"
                rx="150"
                ry="100"
                stroke="#e4ac23"
                strokeWidth="1"
                strokeOpacity="0.2"
                strokeDasharray="6 8"
                transform="rotate(-30 200 240)"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
