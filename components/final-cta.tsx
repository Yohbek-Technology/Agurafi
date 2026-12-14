import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

export function FinalCta() {
  return (
    <section
      id="final-cta"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: "linear-gradient(160deg, #04201c 0%, #031814 60%, #04201c 100%)" }}
    >
      {/* Large radial gold glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[700px] rounded-full opacity-15 blur-[140px]"
        style={{ background: "radial-gradient(circle, #e4ac23, transparent 65%)" }}
      />

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(rgba(228,172,35,0.3) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 80%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          {/* Decorative gold rule */}
          <div className="mb-8 flex items-center justify-center gap-4">
            <div className="h-px w-16 sm:w-24" style={{ background: "linear-gradient(90deg, transparent, #e4ac23)" }} />
            <span className="size-2 rounded-full bg-primary" />
            <div className="h-px w-16 sm:w-24" style={{ background: "linear-gradient(-90deg, transparent, #e4ac23)" }} />
          </div>

          <span className="block mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Let's Build Together
          </span>

          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[42px] xl:text-[48px] font-extrabold text-foreground leading-[1.1] text-balance mb-6">
            Ready to Build Something{" "}
            <span className="text-gradient-gold">Great Together?</span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-muted max-w-2xl mx-auto mb-10">
            Tell us your business goals, target audience, and challenges. We will prepare a clear strategic roadmap to help your brand elevate its reach and drive measurable sales.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-[#c99116] px-8 py-4 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(228,172,35,0.5)]"
            >
              <span>Contact Us</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-8 py-4 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.1] hover:border-white/30"
            >
              <span>Explore Services</span>
            </Link>
          </div>

          <p className="mt-8 text-xs font-medium text-muted-foreground">
            Direct consultation with senior strategists &bull; Clear roadmaps &bull; No obligation
          </p>
        </Reveal>
      </div>
    </section>
  )
}
