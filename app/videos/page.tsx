import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { VideoGallery } from "@/components/video-gallery"

export const metadata: Metadata = {
  title: "Videos & Production Showcase | AGURAFI Digital Marketing",
  description:
    "Explore Agurafi's complete collection of cinematic brand commercials, 9:16 high-retention viral reels, 3D motion design, and event coverage.",
}

export default function VideosPage() {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        {/* 1. Videos Hero — Clean #04201c surface matching Home */}
        <section
          className="relative isolate overflow-hidden pb-24 pt-28 sm:pt-32 lg:pb-28 lg:pt-36"
          style={{ background: "#04201c" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[460px] w-[580px] -translate-x-1/2 rounded-full opacity-10 blur-[120px]"
            style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-36 top-20 -z-10 size-[28rem] rounded-full border border-white/[0.035] sm:size-[36rem]"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Production Portfolio
              </span>
              <h1 className="font-heading text-3xl font-extrabold leading-[1.1] text-foreground text-balance sm:text-4xl lg:text-[46px]">
                Explore our{" "}
                <span className="text-gradient-gold">video collection.</span>
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Commercials, 9:16 social reels, 3D motion graphics, and on-location productions built to capture attention.
              </p>
            </Reveal>
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 sm:h-24">
            <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M0 44C300 112 590 135 880 105C1110 81 1290 43 1440 50V150H0V44Z"
                fill="#06211d"
              />
              <path
                d="M0 78C315 137 600 151 905 124C1130 104 1308 71 1440 76V150H0V78Z"
                fill="#031814"
              />
            </svg>
          </div>
        </section>

        {/* 2. Featured Video Carousel ("Projects that shipped" style) + Filterable 10-Video Grid */}
        <VideoGallery />

        {/* 3. Open Editorial CTA */}
        <section className="relative overflow-hidden py-16 lg:py-24" style={{ background: "#04201c" }}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-[110px]"
            style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
          />
          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-[36px]">
                Ready to Bring Your <span className="text-gradient-gold">Brand Story to Life?</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Whether you need high-energy short-form social content, broadcast-quality commercials, or 3D product animations, our production team is ready to execute.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-primary to-[#c68c12] px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_rgba(228,172,35,0.35)] transition-all hover:-translate-y-0.5"
                >
                  Start Your Video Project
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-8 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/12"
                >
                  Explore All Services
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
