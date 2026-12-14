import Image from "next/image"
import { partnerLogos } from "@/lib/data"

// Use first 6 entries, doubled for seamless loop
const tickerLogos = [...partnerLogos.slice(0, 6), ...partnerLogos.slice(0, 6)]

export function ClientTicker() {
  return (
    <section
      id="client-ticker"
      className="relative overflow-hidden py-5"
      style={{ background: "#031814" }}
    >
      {/* Top separator line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(228,172,35,0.2) 30%, rgba(228,172,35,0.2) 70%, transparent)" }}
      />
      {/* Bottom separator line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(228,172,35,0.2) 30%, rgba(228,172,35,0.2) 70%, transparent)" }}
      />

      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-24"
          style={{ background: "linear-gradient(90deg, #031814, transparent)" }}
        />
        {/* Right fade */}
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-24"
          style={{ background: "linear-gradient(-90deg, #031814, transparent)" }}
        />

        <div className="ticker-track flex items-center gap-8">
          {tickerLogos.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              title={partner.name}
              className="flex-none flex h-12 items-center justify-center"
            >
              <div
                className="flex h-10 items-center justify-center rounded-lg px-4 py-1.5"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  minWidth: "100px",
                }}
              >
                <Image
                  src={partner.imageSrc}
                  alt={partner.name}
                  width={100}
                  height={32}
                  style={{ width: "auto" }}
                  className="max-h-7 w-auto max-w-[80px] object-contain opacity-80"
                />
              </div>

              {/* Separator dot */}
              <span
                className="ml-8 size-1 rounded-full"
                style={{ background: "rgba(228,172,35,0.4)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
