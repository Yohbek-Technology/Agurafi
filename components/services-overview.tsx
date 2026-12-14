import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { services } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function ServicesOverview() {
  return (
    <section
      id="services-overview"
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
      style={{ background: "#f4f7f5" }}
    >
      {/* Subtle geometric dot watermark */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(4,32,28,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span
            className="block mb-3 text-[11px] font-bold uppercase tracking-[0.18em]"
            style={{ color: "#e4ac23" }}
          >
            What We Do
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[36px] font-extrabold leading-tight text-balance" style={{ color: "#04201c" }}>
            Full-Spectrum{" "}
            <span className="text-gradient-gold">Digital Services</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-pretty" style={{ color: "#4a6b63" }}>
            End-to-end capabilities designed to generate reach, authority, and sustainable revenue.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.id} delay={index * 40}>
                <div
                  className="group relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(4,32,28,0.12)]"
                  style={{
                    background: "#ffffff",
                    borderColor: "rgba(4,32,28,0.1)",
                  }}
                >
                  {/* Gold icon circle */}
                  <div
                    className="mb-4 flex size-11 items-center justify-center rounded-full"
                    style={{ background: "rgba(228,172,35,0.15)", border: "1.5px solid rgba(228,172,35,0.4)" }}
                  >
                    <Icon className="size-5" style={{ color: "#e4ac23" }} />
                  </div>

                  <h3
                    className="font-heading text-sm sm:text-base font-bold leading-snug transition-colors group-hover:text-primary mb-2"
                    style={{ color: "#04201c" }}
                  >
                    {service.title}
                  </h3>

                  <p className="text-xs leading-relaxed flex-1" style={{ color: "#4a6b63" }}>
                    {service.description}
                  </p>

                  <div className="mt-4 pt-3.5 border-t" style={{ borderColor: "rgba(4,32,28,0.08)" }}>
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition-all duration-200 group-hover:translate-x-0.5"
                      style={{ color: "#e4ac23" }}
                    >
                      <span>Explore</span>
                      <ArrowRight className="size-3" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #e4ac23, #c99116)",
              color: "#04201c",
              boxShadow: "0 8px 24px rgba(228,172,35,0.3)",
            }}
          >
            <span>Explore All Services</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
