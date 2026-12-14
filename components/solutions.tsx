import Link from "next/link"
import { ArrowRight, Search, Palette, Code2, Rocket } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { WaveDivider } from "@/components/wave-divider"

const capabilities = [
  {
    step: "STEP ONE",
    num: "01",
    title: "Research & Analyze",
    description:
      "Deep audit of existing workflows, market positioning, and audience data to map a high-ROI digital architecture.",
    icon: Search,
    href: "/services#paid-advertising",
  },
  {
    step: "STEP TWO",
    num: "02",
    title: "Concept & Design",
    description:
      "Designing memorable brand identities, intuitive interfaces, and cinematic assets tailored for maximum conversion.",
    icon: Palette,
    href: "/services#branding-identity",
  },
  {
    step: "STEP THREE",
    num: "03",
    title: "Engine & Integrate",
    description:
      "Building high-speed web apps and targeted performance ad funnels across TikTok, Google, and Meta Ads.",
    icon: Code2,
    href: "/services#web-mobile-development",
  },
  {
    step: "STEP FOUR",
    num: "04",
    title: "Deploy & Scale",
    description:
      "Launching live campaigns, monitoring real-time performance, and scaling revenue operations without friction.",
    icon: Rocket,
    href: "/services#marketing-strategy-growth",
  },
]

export function Solutions() {
  return (
    <section id="solutions" className="relative overflow-hidden" style={{ background: "#031814" }}>
      {/* Wave top */}
      <WaveDivider fill="#031814" flip className="relative z-10" />

      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(228,172,35,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary block mb-3">
            Our Process
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-foreground leading-tight text-balance">
            Solutions Designed for{" "}
            <span className="text-gradient-gold">Your Business</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted text-pretty">
            Structured capabilities engineered to solve core growth bottlenecks and drive sustainable results.
          </p>
        </Reveal>

        {/* Horizontal step timeline */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            className="pointer-events-none absolute top-[52px] left-[12.5%] right-[12.5%] hidden h-px lg:block"
            style={{ background: "linear-gradient(90deg, transparent, rgba(228,172,35,0.3) 20%, rgba(228,172,35,0.3) 80%, transparent)" }}
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {capabilities.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.step} delay={index * 80}>
                  <div className="group relative flex flex-col items-center text-center">
                    {/* Ghost number */}
                    <div
                      className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 select-none font-heading font-black leading-none text-white"
                      style={{ fontSize: "clamp(80px, 12vw, 110px)", opacity: 0.04 }}
                      aria-hidden="true"
                    >
                      {item.num}
                    </div>

                    {/* Numbered circle */}
                    <div className="relative z-10 mb-6 flex size-[52px] items-center justify-center rounded-full border-2 border-primary/60 bg-gradient-to-br from-[#0c3832] to-[#041c18] shadow-[0_0_20px_rgba(228,172,35,0.2)] transition-all duration-300 group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(228,172,35,0.4)]">
                      <span className="font-heading text-sm font-black text-accent">{item.num}</span>
                    </div>

                    {/* Icon */}
                    <div className="mb-4 flex size-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-muted transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/15 group-hover:text-accent">
                      <Icon className="size-5" />
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted block mb-2">
                      {item.step}
                    </span>

                    <h3 className="font-heading text-base sm:text-lg font-extrabold text-foreground mb-2 transition-colors group-hover:text-accent">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] leading-relaxed text-muted max-w-[220px]">
                      {item.description}
                    </p>

                    <Link
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary transition-all duration-200 hover:text-accent group-hover:translate-x-0.5"
                    >
                      Explore <ArrowRight className="size-3" />
                    </Link>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>

      {/* Wave bottom — fill is the next section's (ServicesOverview) light background */}
      <WaveDivider fill="#f4f7f5" className="relative z-10" />
    </section>
  )
}
