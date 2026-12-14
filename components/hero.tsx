"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { services } from "@/lib/data"

const heroChecks = [
  "Creative & Performance Campaigns",
  "Data-Driven Growth Strategy",
  "End-to-End Brand Building",
]

// First 4 services for the floating card composition
const floatingServices = services.slice(0, 4)

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-0 sm:pt-36 lg:pt-44"
      style={{ background: "linear-gradient(160deg, #062622 0%, #04201c 55%, #031814 100%)" }}
    >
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
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8 pb-16 sm:pb-20 lg:pb-28">

          {/* Left: headline + text + CTAs + checkmarks */}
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
              and Drive More{" "}
              <span
                className="relative inline-block"
                style={{ textDecoration: "underline", textDecorationColor: "#e4ac23", textDecorationThickness: "3px", textUnderlineOffset: "6px" }}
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

            {/* Checkmark bullet list */}
            <ul className="mt-7 flex flex-col gap-2.5">
              {heroChecks.map((check) => (
                <li key={check} className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-muted">{check}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right (desktop): stacked overlapping service image cards */}
          <div className="relative hidden lg:block h-[480px]">
            {/* Background ambient glow */}
            <div
              className="absolute inset-0 rounded-3xl opacity-30 blur-3xl"
              style={{ background: "radial-gradient(ellipse at center, rgba(228,172,35,0.15), transparent 70%)" }}
            />

            {/* Card stack — 4 overlapping cards with rotation */}
            {floatingServices.map((service, i) => {
              const rotations = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-5"]
              const positions = [
                "top-8 left-4 z-10",
                "top-16 left-20 z-20",
                "top-6 right-4 z-30",
                "bottom-8 left-8 z-40",
              ]
              const sizes = [
                { w: 220, h: 150 },
                { w: 200, h: 140 },
                { w: 230, h: 155 },
                { w: 210, h: 145 },
              ]
              return (
                <div
                  key={service.id}
                  className={`absolute ${positions[i]} ${rotations[i]} overflow-hidden rounded-2xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-500 hover:scale-105 hover:z-50`}
                  style={{
                    width: sizes[i].w,
                    height: sizes[i].h,
                    background: "#0a352f",
                  }}
                >
                  <Image
                    src={service.imageSrc ?? "/images/services/branding.jpg"}
                    alt={service.title}
                    fill
                    sizes="230px"
                    className="object-cover opacity-90"
                  />
                  {/* Label overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      {service.title.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </div>
                </div>
              )
            })}

            {/* Central floating metric card */}
            <div
              className="absolute bottom-10 right-6 z-50 glass-card rounded-2xl px-5 py-4 min-w-[160px]"
              style={{ border: "1px solid rgba(228,172,35,0.3)" }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="size-2 rounded-full bg-accent" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-primary">Results</span>
              </div>
              <div className="font-heading text-2xl font-extrabold text-gradient-gold">6.8×</div>
              <div className="text-[11px] text-muted mt-0.5">Avg. ROAS Lift</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
