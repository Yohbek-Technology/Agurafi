import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { challengesData } from "@/lib/data"

export function Challenges() {
  return (
    <section
      id="challenges"
      className="relative py-16 sm:py-20 lg:py-28 overflow-hidden"
      style={{ background: "#031814" }}
    >
      {/* Ghost text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 select-none flex items-center"
        style={{
          fontSize: "clamp(100px, 20vw, 220px)",
          fontWeight: 900,
          color: "rgba(228,172,35,0.04)",
          letterSpacing: "-0.05em",
          lineHeight: 1,
          fontFamily: "var(--font-heading)",
          paddingLeft: "2%",
        }}
      >
        GROW
      </div>

      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-[500px] w-[500px] rounded-full opacity-10 blur-[120px]"
        style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left: headline + text + CTA */}
          <Reveal className="lg:sticky lg:top-28">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary block mb-4">
              Common Challenges
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-foreground leading-[1.1] text-balance mb-5">
              Turning Business Friction Into{" "}
              <span className="text-gradient-gold">Predictable Growth</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted max-w-md mb-8">
              We work with brands that face real digital marketing challenges — scattered visibility, weak identity, low conversion — and build integrated systems that solve them at the root.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-[#c99116] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(228,172,35,0.45)]"
            >
              <span>Get a Free Strategy Call</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          {/* Right: challenge/solution pairs with gold left border */}
          <div className="flex flex-col gap-5">
            {challengesData.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.challenge} delay={index * 70}>
                  <div
                    className="group relative rounded-xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-white/[0.06]"
                    style={{ borderLeftWidth: "3px", borderLeftColor: "rgba(228,172,35,0.6)" }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                        <Icon className="size-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        {/* Challenge */}
                        <div className="mb-3">
                          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted block mb-1">
                            The Challenge
                          </span>
                          <h3 className="font-heading text-sm font-extrabold text-foreground transition-colors group-hover:text-accent">
                            {item.challenge}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {item.challengeDetail}
                          </p>
                        </div>

                        {/* Divider */}
                        <div className="my-3 border-t border-white/10" />

                        {/* Solution */}
                        <div>
                          <div className="flex items-center gap-1.5 mb-1">
                            <CheckCircle2 className="size-3.5 text-primary" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                              Agurafi's Fix
                            </span>
                          </div>
                          <h4 className="font-heading text-sm font-bold text-white">{item.solution}</h4>
                          <p className="mt-1 text-xs leading-relaxed text-muted/90">{item.solutionDetail}</p>
                        </div>
                      </div>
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
