import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Mail, MapPin } from "lucide-react"
import { services } from "@/lib/data"
import { Reveal } from "@/components/reveal"

// 5 service thumbnails for the floating card composition
const ctaServiceImages = services.slice(0, 5)

export function Team() {
  return (
    <section
      id="cta-final"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: "#04201c" }}
    >
      {/* Background ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full opacity-10 blur-[120px]"
        style={{ background: "radial-gradient(circle, #e4ac23, transparent 65%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Large card */}
          <div
            className="relative overflow-hidden rounded-3xl px-8 py-14 sm:px-12 lg:px-16"
            style={{ background: "#0e453d" }}
          >
            {/* Ghost circular pattern in background */}
            <div
              className="pointer-events-none absolute -right-24 -top-24 size-[400px] rounded-full border border-white/[0.06] opacity-50"
            />
            <div
              className="pointer-events-none absolute -right-8 -top-8 size-[300px] rounded-full border border-white/[0.04] opacity-50"
            />
            <div
              className="pointer-events-none absolute right-20 bottom-10 size-[200px] rounded-full border border-white/[0.05] opacity-50"
            />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

              {/* Left: headline + body + buttons */}
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-[42px] xl:text-[48px] font-extrabold text-foreground leading-[1.1] text-balance mb-5">
                  Agurafi, your{" "}
                  <span className="text-gradient-gold">partner</span>{" "}
                  in digital growth.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-muted max-w-md mb-8">
                  Tell us your business goals, target audience, and challenges. We will prepare a clear strategic roadmap to elevate your brand and drive measurable sales.
                </p>

                <div className="flex flex-wrap gap-4 mb-8">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-[#c99116] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(228,172,35,0.5)]"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.1] hover:border-white/30"
                  >
                    <span>View Services</span>
                  </Link>
                </div>

                {/* Contact info */}
                <div className="flex flex-col gap-2">
                  <a
                    href="mailto:agurafidigtalmarketing@gmail.com"
                    className="inline-flex items-center gap-2 text-xs text-muted hover:text-primary transition-colors"
                  >
                    <Mail className="size-3.5 text-primary shrink-0" />
                    agurafidigtalmarketing@gmail.com
                  </a>
                  <span className="inline-flex items-center gap-2 text-xs text-muted">
                    <MapPin className="size-3.5 text-primary shrink-0" />
                    Addis Ababa, Ethiopia
                  </span>
                </div>
              </div>

              {/* Right: floating card composition using 5 service thumbnails */}
              <div className="relative hidden lg:flex items-center justify-center h-[300px]">
                {ctaServiceImages.map((service, i) => {
                  const positions = [
                    "top-0 left-0",
                    "top-2 right-2",
                    "top-24 left-1/2 -translate-x-1/2 z-10",
                    "bottom-2 left-4",
                    "bottom-0 right-4",
                  ]
                  const rotations = ["-rotate-3", "rotate-4", "rotate-1", "rotate-2", "-rotate-3"]
                  return (
                    <div
                      key={service.id}
                      className={`absolute ${positions[i]} ${rotations[i]} overflow-hidden rounded-xl border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.45)] w-36 h-24`}
                    >
                      <Image
                        src={service.imageSrc ?? "/images/services/branding.jpg"}
                        alt={service.title}
                        fill
                        sizes="144px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                  )
                })}
              </div>

            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
