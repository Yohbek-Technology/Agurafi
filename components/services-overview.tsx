"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { services } from "@/lib/data"
import { Reveal } from "@/components/reveal"

type SlidePosition = "previous" | "active" | "next" | "hidden-left" | "hidden-right"

const AUTO_ADVANCE_MS = 3000

const slidePositionClasses: Record<SlidePosition, string> = {
  previous: "-translate-x-[152%] z-10 opacity-70",
  active: "-translate-x-1/2 z-20 opacity-100",
  next: "translate-x-[52%] z-10 opacity-70",
  "hidden-left": "-translate-x-[252%] z-0 opacity-0",
  "hidden-right": "translate-x-[252%] z-0 opacity-0",
}

function getSlidePosition(index: number, current: number, total: number): SlidePosition {
  const offset = (index - current + total) % total

  if (offset === 0) return "active"
  if (offset === 1) return "next"
  if (offset === total - 1) return "previous"

  return offset < total / 2 ? "hidden-right" : "hidden-left"
}

export function ServicesOverview() {
  const total = services.length
  const sectionRef = useRef<HTMLElement>(null)
  const [current, setCurrent] = useState(Math.min(1, total - 1))
  const [isVisible, setIsVisible] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const remainingTimeRef = useRef(AUTO_ADVANCE_MS)
  const timerStartedAtRef = useRef<number | null>(null)

  const resetTimer = () => {
    remainingTimeRef.current = AUTO_ADVANCE_MS
    timerStartedAtRef.current = null
  }

  const prev = () => {
    resetTimer()
    setCurrent((index) => (index - 1 + total) % total)
  }

  const next = () => {
    resetTimer()
    setCurrent((index) => (index + 1) % total)
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches)
    updatePreference()
    mediaQuery.addEventListener("change", updatePreference)
    return () => mediaQuery.removeEventListener("change", updatePreference)
  }, [])

  useEffect(() => {
    if (!isVisible || isPaused || prefersReducedMotion || total < 2) return

    timerStartedAtRef.current = performance.now()
    const timeoutId = window.setTimeout(() => {
      remainingTimeRef.current = AUTO_ADVANCE_MS
      timerStartedAtRef.current = null
      setCurrent((index) => (index + 1) % total)
    }, remainingTimeRef.current)

    return () => {
      window.clearTimeout(timeoutId)
      if (timerStartedAtRef.current !== null) {
        remainingTimeRef.current = Math.max(
          0,
          remainingTimeRef.current - (performance.now() - timerStartedAtRef.current),
        )
        timerStartedAtRef.current = null
      }
    }
  }, [current, isPaused, isVisible, prefersReducedMotion, total])

  return (
    <section
      ref={sectionRef}
      id="services-overview"
      className="relative overflow-hidden py-20 lg:py-28"
      style={{ background: "#04201c" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(rgba(228,172,35,0.3) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12">
          <h2 className="text-balance font-heading text-2xl font-extrabold leading-tight text-foreground sm:text-3xl lg:text-[42px]">
            Projects that <span className="text-gradient-gold">shipped.</span>
          </h2>
        </Reveal>

        <div
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div
            className="relative mx-auto h-[620px] w-full overflow-hidden sm:h-[640px] lg:h-[460px]"
            aria-live="off"
          >
            {services.map((service, index) => {
              const position = getSlidePosition(index, current, total)
              const isActive = position === "active"

              return (
                <article
                  key={service.id}
                  aria-hidden={!isActive}
                  className={`absolute left-1/2 top-0 h-full w-[80%] transition-[translate,opacity] duration-200 ease-out motion-reduce:transition-none ${slidePositionClasses[position]} ${!isActive ? "pointer-events-none" : ""}`}
                >
                  <div className="relative grid h-full grid-cols-1 overflow-hidden rounded-[26px] border border-white/10 bg-[#031814] shadow-[0_24px_70px_rgba(0,0,0,0.28)] lg:grid-cols-2">
                    <div className="relative min-h-[220px] overflow-hidden lg:min-h-0">
                      <Image
                        src={service.imageSrc ?? "/images/services/branding.jpg"}
                        alt={isActive ? service.title : ""}
                        fill
                        sizes="(min-width: 1024px) 40vw, 80vw"
                        loading={isActive ? "eager" : "lazy"}
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#031814] via-transparent to-transparent opacity-90 lg:hidden" />
                      <span className="absolute left-5 top-5 z-10 rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-primary-foreground">
                        {String(services.indexOf(service) + 1).padStart(2, "0")} /{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="relative flex flex-col justify-center bg-[#031814] p-5 sm:p-8 lg:p-10">
                      <div className="relative z-20">
                        <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                          {service.title.split(" ")[0]} · Service
                        </span>

                        <h3 className="mb-4 font-heading text-xl font-extrabold leading-tight text-foreground sm:text-2xl lg:text-3xl">
                          {service.title}
                        </h3>

                        <p className="mb-6 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                          {service.description}
                        </p>

                        <div className="mb-7 flex flex-wrap gap-2">
                          {(service.deliverables ?? []).slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium text-muted"
                            >
                              {tag.split(" ").slice(0, 3).join(" ")}
                            </span>
                          ))}
                        </div>

                        {isActive && (
                          <Link
                            href={`/services#${service.id}`}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-transform duration-200 hover:translate-x-0.5"
                          >
                            Discuss a Similar Project <ArrowRight className="size-4" />
                          </Link>
                        )}
                      </div>
                    </div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-[42%] z-10 hidden w-[16%] bg-gradient-to-r from-transparent via-[#031814]/80 to-[#031814] shadow-[-18px_0_36px_rgba(0,0,0,0.6)] lg:block"
                    />
                  </div>
                </article>
              )
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-30 w-16 bg-gradient-to-r from-[#04201c] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-30 w-16 bg-gradient-to-l from-[#04201c] to-transparent"
            />

            <button
              type="button"
              onClick={prev}
              aria-label="Previous project"
              className="absolute left-3 top-1/2 z-40 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#031814] text-white shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next project"
              className="absolute right-3 top-1/2 z-40 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#031814] text-white shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <nav aria-label="Project carousel navigation" className="flex items-center gap-4">
              <div className="flex items-center gap-2 sm:gap-3">
                {services.map((service, index) => {
                  const isCurrent = current === index

                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-label={`Go to project ${index + 1}`}
                      aria-current={isCurrent ? "true" : undefined}
                      onClick={() => {
                        if (isCurrent) return
                        resetTimer()
                        setCurrent(index)
                      }}
                      className={`rounded-full transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        isCurrent
                          ? "h-2 w-8 bg-primary"
                          : "size-2 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  )
                })}
              </div>

              <div
                aria-hidden="true"
                className="h-px w-20 overflow-hidden rounded-full bg-white/20 sm:w-28"
              >
                <div
                  key={current}
                  className="h-full origin-left bg-primary"
                  style={{
                    animationName: isVisible && !prefersReducedMotion ? "carousel-progress" : "none",
                    animationDuration: "3s",
                    animationTimingFunction: "linear",
                    animationFillMode: "forwards",
                    animationPlayState: isPaused || !isVisible ? "paused" : "running",
                    transform: "scaleX(0)",
                  }}
                />
              </div>
            </nav>

            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-foreground transition-colors duration-150 hover:text-primary"
            >
              View All Work <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
