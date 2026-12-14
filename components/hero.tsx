"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

const checks = ["Web & Mobile Development", "Custom Software Solutions", "End-to-End Delivery"]

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(170deg,#062622 0%,#04201c 55%,#031814 100%)" }}
    >
      {/* dot-grid texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: "radial-gradient(rgba(228,172,35,0.45) 1px,transparent 1px)",
          backgroundSize: "36px 36px",
          opacity: 0.11,
          maskImage: "radial-gradient(ellipse 85% 70% at 50% 40%,black 10%,transparent 80%)",
        }}
      />
      {/* gold ambient glow */}
      <div
        className="pointer-events-none absolute -top-40 -right-20 z-0 h-[600px] w-[600px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle,rgba(228,172,35,0.12),transparent 65%)" }}
      />

      {/* ─── two-column layout ─── */}
      <div
        className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-16"
        style={{ paddingTop: "clamp(112px,10vw,160px)", paddingBottom: "clamp(120px,13vw,180px)" }}
      >
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">

          {/* ── LEFT ── */}
          <div className="flex flex-col shrink-0" style={{ width: "clamp(280px,40%,440px)" }}>
            <h1
              className="font-heading font-extrabold leading-[1.1] tracking-tight text-white"
              style={{ fontSize: "clamp(32px,3.8vw,52px)" }}
            >
              We Build{" "}
              <span
                style={{
                  background: "linear-gradient(100deg,#e4ac23 0%,#f5c94a 55%,#fbe3a3 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Digital Solutions
              </span>
              <br />
              That{" "}
              <span
                style={{
                  background: "linear-gradient(100deg,#e4ac23 0%,#f5c94a 55%,#fbe3a3 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Move Businesses
              </span>{" "}
              Forward.
            </h1>

            <p className="mt-5 text-sm leading-relaxed" style={{ color: "#b0c4bc", maxWidth: 340 }}>
              We build innovative platforms that connect businesses, customers, and
              partners, making complex digital marketing feel practical, modern, and
              effortless.
            </p>

            <div className="mt-7 flex items-center gap-3 flex-wrap">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(to right,#e4ac23,#c99116)",
                  color: "#08201b",
                  padding: "12px 24px",
                  boxShadow: "0 8px 24px rgba(228,172,35,0.3)",
                }}
              >
                Explore Our Services
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  color: "#f4f7f5",
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.04)",
                  padding: "12px 24px",
                  backdropFilter: "blur(12px)",
                }}
              >
                Start a Project
              </Link>
            </div>

            <div className="mt-5 flex items-center gap-5 flex-nowrap">
              {checks.map((c) => (
                <span key={c} className="flex items-center gap-1.5 whitespace-nowrap" style={{ color: "#b0c4bc", fontSize: 12, fontWeight: 500 }}>
                  <Check size={12} style={{ color: "#e4ac23", flexShrink: 0 }} />
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* ── RIGHT — 5-card collage ── */}
          {/*
            Container is intentionally overflow-visible so the rightmost
            cards can bleed past the grid boundary, exactly like Yohbek.
            Height matches the tallest card stack (~540px).
          */}
          <div
            className="relative hidden lg:block flex-1"
            style={{ height: 560, overflow: "visible" }}
          >
            {/* ambient glow behind cards */}
            <div
              className="pointer-events-none absolute blur-3xl"
              style={{
                inset: 0,
                background: "radial-gradient(ellipse at 60% 45%,rgba(228,172,35,0.15),transparent 65%)",
                opacity: 0.6,
              }}
            />

            {/*
              All cards share the same width (340px) and chrome height (26px).
              Positions are calibrated to match the Yohbek reference:

              Branding     = CBHI Platform    : top-right, back (z1)
              Social Media = HealthConnect    : upper-left, prominent (z2)
              Video Editing= Feta|P Insurance : center-right, mid (z3)
              Paid Ads     = Awash Insurance  : lower-left, back-mid (z2)
              Web Dev      = Kenema Pharmacy  : bottom-right, front (z4)
            */}

            {[
              { label:"Branding",      src:"/images/services/branding.jpeg",                 top:  0, left:200, w:340, h:175, z:10, rot:"0deg"  },
              { label:"Social Media",  src:"/images/services/social-media-management.jpeg",  top: 35, left:  0, w:340, h:295, z:20, rot:"-1deg" },
              { label:"Video Editing", src:"/images/services/video-editing.jpeg",            top:175, left:175, w:340, h:175, z:30, rot:"0deg"  },
              { label:"Paid Ads",      src:"/images/services/paid-ads.jpeg",                 top:305, left: 10, w:340, h:175, z:20, rot:"0deg"  },
              { label:"Web Dev",       src:"/images/services/web-dev.jpeg",                  top:325, left:195, w:380, h:235, z:40, rot:"1deg"  },
            ].map(({ label, src, top, left, w, h, z, rot }) => (
              <div
                key={label}
                className="absolute overflow-hidden rounded-xl group transition-all duration-500 hover:scale-[1.03]"
                style={{
                  top, left, width: w, height: h, zIndex: z,
                  transform: `rotate(${rot})`,
                  border: "1px solid rgba(255,255,255,0.18)",
                  boxShadow: "0 20px 56px rgba(0,0,0,0.7)",
                }}
              >
                {/* macOS-style chrome bar */}
                <div
                  className="flex shrink-0 items-center gap-[6px] px-3"
                  style={{
                    height: 26,
                    background: "rgba(255,255,255,0.95)",
                    borderBottom: "1px solid rgba(0,0,0,0.08)",
                  }}
                >
                  <span style={{ width:9,height:9,borderRadius:"50%",background:"#ff5f57",display:"inline-block" }} />
                  <span style={{ width:9,height:9,borderRadius:"50%",background:"#febc2e",display:"inline-block" }} />
                  <span style={{ width:9,height:9,borderRadius:"50%",background:"#28c840",display:"inline-block" }} />
                  <span
                    className="ml-2 truncate"
                    style={{ color:"#1a1a1a", fontSize:10, fontWeight:600, letterSpacing:"-0.01em" }}
                  >
                    {label}
                  </span>
                </div>

                {/* full-bleed image */}
                <div className="relative w-full" style={{ height: h - 26 }}>
                  <Image
                    src={src}
                    alt={label}
                    fill
                    className="object-cover"
                    style={{ transition: "transform 0.5s,filter 0.5s" }}
                    sizes="400px"
                  />
                  {/* hover blur + label */}
                  <div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ background: "rgba(0,0,0,0.08)" }}
                  >
                    <span
                      className="text-xs font-bold text-white px-3 py-1.5 rounded-full whitespace-nowrap"
                      style={{
                        background: "rgba(228,172,35,0.22)",
                        border: "1px solid rgba(228,172,35,0.5)",
                        backdropFilter: "blur(8px)",
                        animation: "typeReveal 0.4s steps(16,end) forwards",
                      }}
                    >
                      {label}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── bottom curved divider ───
          The SVG sits at the very bottom of the section.
          #031814 is the ticker strip colour directly below.
          The curve rises from both bottom corners to a peak at center,
          exactly matching Yohbek's white curved bottom transition.
      */}
      <div
        aria-hidden="true"
        className="hero-arc-divider pointer-events-none absolute bottom-0 inset-x-0 z-20"
        style={{ lineHeight: 0 }}
      >
        <svg
          viewBox="0 0 1440 110"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: 110 }}
        >
          <path d="M0,110 C480,8 960,8 1440,110 L1440,110 L0,110 Z" fill="#031814" />
        </svg>
      </div>
    </section>
  )
}
