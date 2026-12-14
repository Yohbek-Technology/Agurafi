import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Mail, MapPin, Share2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { WaveDivider } from "@/components/wave-divider"
import { VideoShowcase } from "@/components/video-showcase"
import { videos } from "@/data/videos"
import { aboutStats, services, teamMembers } from "@/lib/data"

export const metadata: Metadata = {
  title: "About Us | AGURAFI Digital Marketing",
  description:
    "Meet the team behind Agurafi Digital Marketing—creative strategists, designers, and developers helping brands grow.",
}

const ctaServiceImages = services.slice(0, 5)

const missionVision = [
  {
    label: "Our Mission",
    title: "Make digital growth simple and measurable.",
    description:
      "We combine video storytelling, thoughtful design, and targeted campaigns so brands reach the right audience.",
  },
  {
    label: "Our Vision",
    title: "Raise the creative bar across East Africa.",
    description:
      "We pair international production quality with local market insight to build brands people trust.",
  },
]

const coreValues = [
  {
    num: "01",
    title: "Purposeful Strategy",
    description: "Every campaign starts with your real business goals.",
  },
  {
    num: "02",
    title: "Craft & Detail",
    description: "Clean design and sharp video that earn instant trust.",
  },
  {
    num: "03",
    title: "Agile Delivery",
    description: "Fast, focused execution from concept to launch.",
  },
  {
    num: "04",
    title: "Open Partnership",
    description: "Clear communication and honest results, always.",
  },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        {/* 1. About Hero Section — Clean, Comfortable Editorial Layout */}
        <section
          className="relative isolate overflow-hidden pb-24 pt-28 sm:pt-32 lg:pb-28 lg:pt-36"
          style={{ background: "#04201c" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[460px] w-[580px] -translate-x-1/2 rounded-full opacity-10 blur-[120px]"
            style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-36 top-20 -z-10 size-[28rem] rounded-full border border-white/[0.035] sm:size-[36rem]"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Who We Are
              </span>
              <h1 className="font-heading text-3xl font-extrabold leading-[1.1] text-foreground text-balance sm:text-4xl lg:text-[46px]">
                Creative minds &amp;{" "}
                <span className="text-gradient-gold">digital builders.</span>
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Based in Addis Ababa, Agurafi brings together strategy, visual production, and engineering to help modern businesses stand out.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-br from-primary to-[#c68c12] px-6 text-[13px] font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(228,172,35,0.38)]"
                >
                  Work With Us
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/[0.03] px-6 text-[13px] font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary/10"
                >
                  Explore Services
                </Link>
              </div>
            </Reveal>

            {/* Compact 3-stat strip */}
            <Reveal delay={100} className="mx-auto mt-12 max-w-4xl">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {aboutStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 backdrop-blur-sm transition-colors hover:border-primary/30"
                  >
                    <span className="text-xs font-medium uppercase tracking-wider text-muted">
                      {stat.label}
                    </span>
                    <span className="font-heading text-2xl font-extrabold text-primary tabular-nums">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 sm:h-24">
            <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M0 44C300 112 590 135 880 105C1110 81 1290 43 1440 50V150H0V44Z"
                fill="#0b302a"
              />
              <path
                d="M0 78C315 137 600 151 905 124C1130 104 1308 71 1440 76V150H0V78Z"
                fill="#0a352f"
              />
            </svg>
          </div>
        </section>

        {/* 2. Mission & Vision */}
        <section
          className="relative overflow-hidden pb-24 pt-12 sm:pb-28 sm:pt-14 lg:pb-32"
          style={{ background: "#0a352f" }}
        >
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mb-10 max-w-2xl">
              <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Our Direction
              </span>
              <h2 className="font-heading text-2xl font-extrabold leading-tight text-foreground sm:text-3xl lg:text-[38px] text-balance">
                Why we do what{" "}
                <span className="text-gradient-gold">we do.</span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {missionVision.map((item, index) => (
                <Reveal key={item.label} delay={index * 80} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0b3832]/90 p-8 shadow-lg transition-colors duration-200 hover:border-primary/40 sm:p-10">
                    <div>
                      <div className="mb-5 flex items-center gap-3">
                        <span className="h-0.5 w-6 rounded-full bg-primary" />
                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                          {item.label}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl font-extrabold leading-snug text-foreground sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 sm:h-24">
            <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M0 44C300 112 590 135 880 105C1110 81 1290 43 1440 50V150H0V44Z"
                fill="#06211d"
              />
              <path
                d="M0 78C315 137 600 151 905 124C1130 104 1308 71 1440 76V150H0V78Z"
                fill="#031814"
              />
            </svg>
          </div>
        </section>

        {/* 3. Core Values — 2x2 Left-Accented Grid */}
        <section
          className="relative overflow-hidden py-14 pb-20 lg:py-20 lg:pb-24"
          style={{ background: "#031814" }}
        >
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mb-12 max-w-2xl">
              <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Our Principles
              </span>
              <h2 className="font-heading text-2xl font-extrabold leading-[1.1] text-foreground text-balance sm:text-3xl lg:text-[38px]">
                Values behind{" "}
                <span className="text-gradient-gold">every project.</span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {coreValues.map((value, index) => (
                <Reveal key={value.num} delay={index * 60}>
                  <div className="flex items-start gap-5 rounded-r-2xl border border-white/10 border-l-2 border-l-primary bg-[#072620]/80 p-6 transition-colors duration-200 hover:bg-[#093129]">
                    <span className="font-heading text-2xl font-extrabold text-primary/80 tabular-nums">
                      {value.num}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                        {value.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <WaveDivider fill="#021310" className="relative z-10 mt-12" />
        </section>

        {/* 4. Work in Motion / Video Showcase */}
        <VideoShowcase items={videos} />

        {/* 5. Team Showcase */}
        <section
          className="relative overflow-hidden py-20 pb-28 lg:py-24 lg:pb-32"
          style={{ background: "#031814" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(rgba(228,172,35,0.3) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
              maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="font-heading text-2xl font-extrabold text-foreground text-balance sm:text-3xl lg:text-[38px]">
                Meet the{" "}
                <span className="text-gradient-gold">specialists.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted text-pretty sm:text-base">
                Strategists, designers, filmmakers, and developers working together.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 sm:gap-6">
              {teamMembers.map((member, index) => (
                <Reveal key={member.name} delay={index * 60} className="h-full">
                  <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white shadow-lg">
                    <div className="relative aspect-square w-full overflow-hidden bg-black/40">
                      <Image
                        src={member.imageSrc}
                        alt={member.name}
                        fill
                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-top"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-lg"
                      >
                        <Share2 className="size-4" />
                      </span>
                    </div>

                    <div className="flex flex-col justify-center bg-white px-2 py-2 text-center lg:px-0.5 xl:px-2">
                      <h3 className="font-heading text-sm font-bold text-[#0b302a]">
                        {member.name}
                      </h3>
                      <p className="mt-1 whitespace-nowrap text-[10px] font-medium leading-snug text-primary lg:text-[9px] xl:text-[10px]">
                        {member.role}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 sm:h-24">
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

        {/* 6. Final CTA with 5 Floating Service Photos */}
        <section
          className="relative overflow-hidden py-16 lg:py-24"
          style={{ background: "#04201c" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-[120px]"
            style={{ background: "radial-gradient(circle, #e4ac23, transparent 65%)" }}
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div
                className="relative overflow-hidden rounded-3xl px-8 py-14 sm:px-12 lg:px-16"
                style={{ background: "#0e453d" }}
              >
                <div className="pointer-events-none absolute -right-24 -top-24 size-[400px] rounded-full border border-white/[0.06] opacity-50" />
                <div className="pointer-events-none absolute -right-8 -top-8 size-[300px] rounded-full border border-white/[0.04] opacity-50" />
                <div className="pointer-events-none absolute bottom-10 right-20 size-[200px] rounded-full border border-white/[0.05] opacity-50" />

                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
                  {/* Left: headline + body + buttons */}
                  <div>
                    <h2 className="mb-5 font-heading text-2xl font-extrabold leading-[1.1] text-foreground text-balance sm:text-3xl lg:text-[42px] xl:text-[46px]">
                      Ready to build{" "}
                      <span className="text-gradient-gold">something great?</span>
                    </h2>
                    <p className="mb-8 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                      Let&apos;s talk about your brand, your goals, and how our team can help you grow.
                    </p>

                    <div className="mb-8 flex flex-wrap gap-4">
                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-[#c99116] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(228,172,35,0.5)]"
                      >
                        <span>Get Started</span>
                        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.1]"
                      >
                        <span>View Services</span>
                      </Link>
                    </div>

                    <div className="flex flex-col gap-2">
                      <a
                        href="mailto:agurafidigtalmarketing@gmail.com"
                        className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-primary"
                      >
                        <Mail className="size-3.5 shrink-0 text-primary" />
                        agurafidigtalmarketing@gmail.com
                      </a>
                      <span className="inline-flex items-center gap-2 text-xs text-muted">
                        <MapPin className="size-3.5 shrink-0 text-primary" />
                        Addis Ababa, Ethiopia
                      </span>
                    </div>
                  </div>

                  {/* Right: floating card composition using 5 service thumbnails */}
                  <div className="relative hidden h-[300px] items-center justify-center lg:flex">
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
                          className={`absolute ${positions[i]} ${rotations[i]} h-24 w-36 overflow-hidden rounded-xl border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.45)]`}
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
      </main>
      <Footer />
    </>
  )
}
