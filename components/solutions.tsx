import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { services } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function Solutions() {
  return (
    <section
      id="solutions"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: "#0a352f" }}
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 80% 50%, rgba(228,172,35,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-16">

          {/* Left: label + headline + body + CTA */}
          <Reveal className="lg:sticky lg:top-28">
            <span className="block mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              Why Agurafi
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-foreground leading-[1.1] text-balance mb-5">
              We create campaigns that{" "}
              <span
                className="text-gradient-gold"
                style={{ textDecoration: "underline", textDecorationColor: "#e4ac23", textDecorationThickness: "3px", textUnderlineOffset: "6px" }}
              >
                work.
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted max-w-md mb-8">
              From brand identity to performance campaigns, we bring together creative strategy, design, and technology to help Ethiopian businesses grow online.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 hover:translate-x-0.5 text-primary"
            >
              See All Services <ArrowRight className="size-4" />
            </Link>
          </Reveal>

          {/* Right: 2×3 grid of service capability cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {services.slice(0, 6).map((service, index) => {
              const Icon = service.icon
              return (
                <Reveal key={service.id} delay={index * 50}>
                  <div
                    className="group relative flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-primary/50 hover:bg-white/[0.06]"
                  >
                    <div
                      className="mb-3 flex size-9 items-center justify-center rounded-lg"
                      style={{ background: "rgba(228,172,35,0.12)", border: "1px solid rgba(228,172,35,0.3)" }}
                    >
                      <Icon className="size-4 text-primary" />
                    </div>
                    <h3 className="font-heading text-xs sm:text-sm font-bold text-foreground leading-snug mb-1 group-hover:text-accent transition-colors line-clamp-2">
                      {service.title}
                    </h3>
                    <p className="text-[11px] leading-relaxed text-muted line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
