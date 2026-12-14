import { Reveal } from "@/components/reveal"
import { WaveDivider } from "@/components/wave-divider"

const processSteps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    description: "Audit your brand, analyze competitors, and map a full-funnel growth plan.",
  },
  {
    num: "02",
    title: "Creative & Design",
    description: "Produce brand assets, visuals, and campaigns built for maximum conversion.",
  },
  {
    num: "03",
    title: "Execution & Launch",
    description: "Deploy ads, publish content, and launch digital touchpoints with precision.",
  },
  {
    num: "04",
    title: "Measure & Scale",
    description: "Track performance, optimize continuously, and scale what works.",
  },
]

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden"
      style={{ background: "#021310" }}
    >
      {/* Wave top */}
      <WaveDivider fill="#021310" flip className="relative z-10" />

      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(228,172,35,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-foreground leading-[1.1] text-balance">
            From brief to results,{" "}
            <span className="text-gradient-gold">we own every step.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted text-pretty">
            A clear, proven 4-step process that takes you from initial idea to measurable growth.
          </p>
        </Reveal>

        {/* Horizontal 4-step timeline */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            className="pointer-events-none absolute top-[26px] left-[12.5%] right-[12.5%] hidden h-px lg:block"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(228,172,35,0.3) 10%, rgba(228,172,35,0.3) 90%, transparent)",
            }}
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, index) => (
              <Reveal key={step.num} delay={index * 80}>
                <div className="group relative flex flex-col items-center text-center">
                  {/* Giant ghost number */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 select-none font-heading font-black leading-none text-white"
                    style={{ fontSize: "clamp(80px, 12vw, 120px)", opacity: 0.04 }}
                  >
                    {step.num}
                  </div>

                  {/* Gold-outlined number circle */}
                  <div className="relative z-10 mb-6 flex size-[52px] items-center justify-center rounded-full border-2 border-primary/60 bg-gradient-to-br from-[#0c3832] to-[#041c18] shadow-[0_0_20px_rgba(228,172,35,0.2)] transition-all duration-300 group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(228,172,35,0.4)]">
                    <span className="font-heading text-sm font-black text-accent">{step.num}</span>
                  </div>

                  <h3 className="font-heading text-base sm:text-lg font-extrabold text-foreground mb-2 transition-colors group-hover:text-accent">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] leading-relaxed text-muted max-w-[200px]">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <WaveDivider fill="#0a352f" className="relative z-10" />
    </section>
  )
}
