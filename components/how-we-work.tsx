import Image from "next/image"
import { partnerLogos } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="relative overflow-hidden py-12 lg:py-16"
      style={{ background: "#0a352f" }}
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-[400px] w-[400px] rounded-full opacity-10 blur-[120px]"
        style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-8 max-w-2xl text-center">
          <span className="block mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Trusted By
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-foreground text-balance">
            Brands that{" "}
            <span className="text-gradient-gold">chose us.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted text-pretty">
            From startups to established enterprises, we partner with brands across diverse Ethiopian industries.
          </p>
        </Reveal>

        {/* Logo grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 sm:gap-4">
          {partnerLogos.map((partner, index) => (
            <Reveal key={partner.name} delay={index * 40}>
              <div
                className="group flex h-20 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-white/[0.07] hover:shadow-[0_4px_20px_rgba(228,172,35,0.1)] sm:h-24"
              >
                <Image
                  src={partner.imageSrc}
                  alt={partner.name}
                  width={144}
                  height={48}
                  loading={index < 6 ? "eager" : "lazy"}
                  sizes="144px"
                  className="h-12 w-36 max-w-full object-contain opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
