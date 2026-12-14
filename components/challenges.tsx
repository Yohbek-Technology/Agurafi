import Image from "next/image"
import { aboutStats } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function Challenges() {
  return (
    <section
      id="challenges"
      className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-20"
      style={{ background: "#031814" }}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute top-0 left-0 h-[500px] w-[500px] rounded-full opacity-10 blur-[120px]"
        style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">

          {/* Left: label + headline + body + stat bars + link */}
          <Reveal>
            <span className="block mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              About Agurafi
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-foreground leading-[1.1] text-balance mb-5">
              Built for{" "}
              <span
                className="text-gradient-gold"
                style={{ textDecoration: "underline", textDecorationColor: "#e4ac23", textDecorationThickness: "3px", textUnderlineOffset: "6px" }}
              >
                growth.
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted max-w-md mb-8">
              Agurafi is a full-service digital marketing agency based in Addis Ababa, Ethiopia. We combine creative strategy, design, and performance marketing to help brands gain visibility, build authority, and convert audiences into customers.
            </p>

            <div className="mb-8 flex flex-col gap-4">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-5"
                >
                  <span aria-hidden="true" className="h-10 w-[3px] shrink-0 rounded-full bg-primary" />
                  <span className="min-w-[64px] font-heading text-3xl font-extrabold text-primary tabular-nums">
                    {stat.value}
                  </span>
                  <span className="text-sm font-medium uppercase text-muted">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right: photo card with floating location badge */}
          <Reveal delay={100} className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 aspect-[5/6] max-w-sm mx-auto lg:mx-0 lg:max-w-none">
              <Image
                src="/images/about/agurafi-digital-vision.jpg"
                alt="Agurafi — digital vision"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031814]/60 via-transparent to-transparent" />
            </div>

            {/* Floating location badge */}
            <div
              className="absolute bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:right-0 lg:translate-x-0 lg:bottom-8 flex items-center gap-2 rounded-full border border-white/15 bg-[#031814]/90 px-4 py-2.5 backdrop-blur-md"
              style={{ border: "1px solid rgba(228,172,35,0.3)" }}
            >
              <span className="size-2 rounded-full bg-primary" />
              <span className="text-xs font-semibold text-foreground">Addis Ababa, Ethiopia</span>
            </div>
          </Reveal>

        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14"
      >
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M0 28C160 4 320 4 480 28S800 52 960 28S1280 4 1440 28L1440 56H0Z"
            fill="#021310"
          />
          <path
            d="M0 28C160 4 320 4 480 28S800 52 960 28S1280 4 1440 28"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeDasharray="2 10"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
          <path
            d="M650 42C690 49 750 49 790 42"
            fill="none"
            stroke="#e4ac23"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </svg>
      </div>
    </section>
  )
}
