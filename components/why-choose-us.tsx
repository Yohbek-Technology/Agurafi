import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { whyChooseUsData, aboutStats } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative py-16 sm:py-20 lg:py-28 overflow-hidden"
      style={{ background: "#f4f7f5" }}
    >
      {/* Subtle geometric watermark */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(rgba(4,32,28,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-16">

          {/* Left column: label + headline + body + CTA + stats */}
          <Reveal>
            <span
              className="block mb-3 text-[11px] font-bold uppercase tracking-[0.18em]"
              style={{ color: "#e4ac23" }}
            >
              Why Agurafi
            </span>
            <h2
              className="font-heading text-2xl sm:text-3xl lg:text-[42px] font-extrabold leading-[1.1] text-balance mb-5"
              style={{ color: "#04201c" }}
            >
              Why Partner With{" "}
              <span className="text-gradient-gold">Agurafi</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed mb-8 max-w-md" style={{ color: "#4a6b63" }}>
              Creative ambition paired with engineering discipline and performance focus. We treat your growth as our mandate — not a deliverable.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 hover:translate-x-0.5"
              style={{ color: "#e4ac23" }}
            >
              More about us <ArrowRight className="size-4" />
            </Link>

            {/* Stat strip */}
            <div className="mt-10 pt-8 border-t grid grid-cols-3 gap-6" style={{ borderColor: "rgba(4,32,28,0.1)" }}>
              {aboutStats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={i > 0 ? "border-l pl-6" : ""}
                  style={i > 0 ? { borderColor: "rgba(4,32,28,0.1)" } : undefined}
                >
                  <div className="font-heading text-2xl sm:text-3xl font-extrabold text-gradient-gold">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm" style={{ color: "#4a6b63" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right column: 4 feature cards stacked */}
          <div className="flex flex-col gap-4">
            {whyChooseUsData.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={index * 70}>
                  <div
                    className="group relative flex items-start gap-4 rounded-xl border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(4,32,28,0.1)]"
                    style={{
                      background: "#ffffff",
                      borderColor: "rgba(4,32,28,0.1)",
                    }}
                  >
                    {/* Gold icon */}
                    <div
                      className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-105"
                      style={{
                        background: "rgba(228,172,35,0.12)",
                        border: "1.5px solid rgba(228,172,35,0.4)",
                      }}
                    >
                      <Icon className="size-5" style={{ color: "#e4ac23" }} />
                    </div>

                    <div>
                      <h3
                        className="font-heading text-sm sm:text-base font-extrabold mb-1.5 transition-colors"
                        style={{ color: "#04201c" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: "#4a6b63" }}>
                        {item.description}
                      </p>
                    </div>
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
