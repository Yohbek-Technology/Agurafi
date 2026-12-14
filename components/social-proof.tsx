import Image from "next/image"
import { partnerLogos } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function SocialProof() {
  // Double the array so the ticker loops seamlessly
  const logos = [...partnerLogos, ...partnerLogos]

  return (
    <section
      id="clients"
      className="relative py-16 lg:py-20 overflow-hidden"
      style={{ background: "#f4f7f5" }}
    >
      {/* Subtle dot watermark */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(rgba(4,32,28,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <span
            className="block mb-3 text-[11px] font-bold uppercase tracking-[0.18em]"
            style={{ color: "#e4ac23", letterSpacing: "0.18em" }}
          >
            Trusted By
          </span>
          <h2
            className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-tight text-balance"
            style={{ color: "#04201c" }}
          >
            Brands That Trust{" "}
            <span className="text-gradient-gold">Agurafi</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-pretty" style={{ color: "#4a6b63" }}>
            Delivering performance campaigns, brand identities, and modern web solutions across diverse Ethiopian industries.
          </p>
        </Reveal>
      </div>

      {/* Marquee ticker */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-24"
          style={{ background: "linear-gradient(90deg, #f4f7f5, transparent)" }}
        />
        {/* Right fade */}
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-24"
          style={{ background: "linear-gradient(-90deg, #f4f7f5, transparent)" }}
        />

        <div className="flex ticker-track gap-6 py-3">
          {logos.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              title={partner.name}
              className="flex-none flex h-16 items-center justify-center rounded-xl border px-5 py-2 transition-all duration-200 hover:border-primary/50"
              style={{
                background: "#ffffff",
                borderColor: "rgba(4,32,28,0.1)",
                minWidth: "120px",
              }}
            >
              <Image
                src={partner.imageSrc}
                alt={partner.name}
                width={120}
                height={40}
                style={{ width: "auto" }}
                className="max-h-8 w-auto max-w-[100px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
