"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { services } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function ServicesOverview() {
  const [current, setCurrent] = useState(0)
  const total = services.length

  const prev = () => setCurrent((c) => (c - 1 + total) % total)
  const next = () => setCurrent((c) => (c + 1) % total)

  const service = services[current]

  return (
    <section
      id="services-overview"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: "#04201c" }}
    >
      {/* Subtle dot overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(rgba(228,172,35,0.3) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <Reveal className="mb-12">
          <span className="block mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Selected Work
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-foreground leading-tight text-balance">
            Campaigns that{" "}
            <span className="text-gradient-gold">delivered.</span>
          </h2>
        </Reveal>

        {/* Large carousel card */}
        <Reveal>
          <div
            className="relative overflow-hidden rounded-3xl border border-white/10"
            style={{ background: "#0a352f" }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[380px]">

              {/* Left: service image */}
              <div className="relative overflow-hidden min-h-[260px] lg:min-h-[380px]">
                <Image
                  key={service.id}
                  src={service.imageSrc ?? "/images/services/branding.jpg"}
                  alt={service.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-all duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a352f] opacity-60 hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a352f] via-black/10 to-transparent lg:hidden" />
              </div>

              {/* Right: project details */}
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <span className="block mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  {service.title.split(" ")[0]} · Service
                </span>

                <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold text-foreground leading-tight mb-4">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted mb-6 max-w-md">
                  {service.description}
                </p>

                {/* Tags / deliverables as chips */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {(service.deliverables ?? []).slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary"
                    >
                      {tag.split(" ").slice(0, 3).join(" ")}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/services#${service.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-200 hover:translate-x-0.5"
                >
                  Discuss a Similar Project <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          {/* Arrow buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Previous project"
              className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-muted transition-all duration-200 hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next project"
              className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-muted transition-all duration-200 hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          {/* Dot navigation */}
          <div className="flex items-center gap-2">
            {services.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="carousel-dot transition-all duration-200"
                style={{
                  width: i === current ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: i === current ? "#e4ac23" : "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>

          {/* Counter */}
          <span className="text-sm font-semibold text-muted">
            <span className="text-foreground">{String(current + 1).padStart(2, "0")}</span>
            {" / "}
            {String(total).padStart(2, "0")}
          </span>
        </div>

      </div>
    </section>
  )
}
