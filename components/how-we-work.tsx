import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { workStepsData } from "@/lib/data"
import { Reveal } from "@/components/reveal"
import { WaveDivider } from "@/components/wave-divider"

// Extended step details for deliverables display
const stepDetails = [
  {
    deliverables: [
      "Brand & Competitor Analysis",
      "Paid Ads Funnel Mapping",
      "Technical Architecture Plan",
    ],
  },
  {
    deliverables: [
      "Cinematic Video Production",
      "Brand Identity & Graphic Design",
      "High-Performance Web Build",
    ],
  },
  {
    deliverables: [
      "Social Media Management",
      "Ad Budget Optimization",
      "Monthly Growth Reviews",
    ],
  },
]

export function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="relative overflow-hidden"
      style={{ background: "#031814" }}
    >
      {/* Wave top */}
      <WaveDivider fill="#031814" flip className="relative z-10" />

      {/* Ambient gold glow center */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(228,172,35,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary block mb-3">
            How We Work
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-foreground leading-tight text-balance">
            A Clear Path From{" "}
            <span className="text-gradient-gold">Strategy to Scale</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted text-pretty">
            A 3-stage delivery pipeline engineered to turn ambitious brand visions into high-velocity growth machines.
          </p>
        </Reveal>

        {/* Horizontal steps */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
          {workStepsData.map((item, index) => (
            <Reveal key={item.step} delay={index * 90}>
              <div className="group relative flex flex-col items-center text-center">
                {/* Giant ghost number */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 select-none font-heading font-black leading-none"
                  style={{
                    fontSize: "clamp(100px, 16vw, 160px)",
                    color: "rgba(255,255,255,0.03)",
                  }}
                >
                  {item.step}
                </div>

                {/* Gold outlined circle with step number */}
                <div className="relative z-10 mb-6 flex size-[60px] items-center justify-center rounded-full border-2 border-primary/60 bg-gradient-to-br from-[#0c3832] to-[#041c18] shadow-[0_0_24px_rgba(228,172,35,0.2)] transition-all duration-300 group-hover:border-primary group-hover:shadow-[0_0_36px_rgba(228,172,35,0.4)]">
                  <span className="font-heading text-base font-black text-accent">{item.step}</span>
                </div>

                <h3 className="font-heading text-lg sm:text-xl font-extrabold text-foreground mb-3 transition-colors group-hover:text-accent">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm leading-relaxed text-muted max-w-[260px] mb-5">
                  {item.description}
                </p>

                {/* Deliverables */}
                <ul className="w-full max-w-[260px] flex flex-col gap-2">
                  {stepDetails[index].deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-2 rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2 text-xs text-muted"
                    >
                      <span className="size-1.5 rounded-full bg-primary shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-12 text-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-[#c99116] px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(228,172,35,0.45)]"
          >
            <span>Start Your Project</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>

      {/* Wave bottom — fill is the next section's (SocialProof) light background */}
      <WaveDivider fill="#f4f7f5" className="relative z-10" />
    </section>
  )
}
