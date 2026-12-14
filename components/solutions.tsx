import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

const solutionTiles = [
  {
    id: "paid-advertising",
    title: "Paid Advertising",
    description: "Meta, Google & TikTok campaigns",
  },
  {
    id: "social-media-management",
    title: "Social Media",
    description: "Content calendars & community",
  },
  {
    id: "social-media-marketing",
    title: "Social Campaigns",
    description: "Campaigns for reach & growth",
  },
  {
    id: "branding-identity",
    title: "Brand Identity",
    description: "Strategy, visuals & identity",
  },
  {
    id: "video-editing-motion",
    title: "Video Editing",
    description: "Promotional & social videos",
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description: "Posters & digital assets",
  },
]

export function Solutions() {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden pt-12 pb-28 sm:pt-14 sm:pb-32 lg:pt-12 lg:pb-36"
      style={{ background: "#0a352f" }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="max-w-[34rem]">
            <h2 className="mb-5 text-balance font-heading text-[clamp(1.5rem,2.7vw,2.875rem)] font-extrabold leading-[1.08] text-foreground max-[360px]:text-[22px]">
              We create campaigns{" "}
              <br className="hidden sm:block" />
              that{" "}
              <span
                className="relative inline-block whitespace-nowrap"
              >
                work.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-primary"
                />
              </span>
            </h2>
            <p className="mb-8 max-w-md text-pretty text-base leading-relaxed text-muted sm:text-lg">
              From brand identity to performance campaigns, we bring together creative strategy, design, and technology to help Ethiopian businesses grow online.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 hover:translate-x-0.5 text-primary"
            >
              See All Services <ArrowRight className="size-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 xl:grid-cols-3">
            {solutionTiles.map((service, index) => {
              return (
                <Reveal key={service.id} className="h-full" delay={index * 50}>
                  <Link
                    href={`/services#${service.id}`}
                    className="group relative isolate flex min-h-28 h-full flex-col justify-center overflow-hidden bg-[#0b3832] px-5 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 bg-[#031814] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-5 top-5 z-10 h-0.5 w-5 rounded-full bg-primary opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                    <h3 className="relative z-10 mb-1 font-heading text-[13px] font-bold leading-snug text-foreground sm:text-sm">
                      {service.title}
                    </h3>
                    <p className="relative z-10 text-[11px] leading-4 text-muted sm:text-xs">
                      {service.description}
                    </p>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 sm:h-28">
        <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M0 44C300 112 590 135 880 105C1110 81 1290 43 1440 50V150H0V44Z"
            fill="#0b302a"
          />
          <path
            d="M0 78C315 137 600 151 905 124C1130 104 1308 71 1440 76V150H0V78Z"
            fill="#04201c"
          />
        </svg>
      </div>
    </section>
  )
}
