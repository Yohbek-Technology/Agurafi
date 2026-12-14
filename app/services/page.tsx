import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { WaveDivider } from "@/components/wave-divider"
import { services } from "@/lib/data"

export const metadata: Metadata = {
  title: "Services | AGURAFI Digital Marketing",
  description:
    "Explore our full suite of digital marketing, performance advertising, creative branding, video production, and full-stack development services.",
}

export default function ServicesPage() {
  const total = services.length

  return (
    <>
      <Header />
      <main className="overflow-hidden">
        {/* 1. Services Hero — Clean #04201c surface without redirect buttons */}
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
                Our Capabilities
              </span>
              <h1 className="font-heading text-3xl font-extrabold leading-[1.1] text-foreground text-balance sm:text-4xl lg:text-[46px]">
                Services built to{" "}
                <span className="text-gradient-gold">scale your brand.</span>
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Creative visual production, targeted paid media, and modern web engineering under one roof.
              </p>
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

        {/* 2. Simple Alternating Split Cards — Matching Home "Projects that shipped." structure */}
        <section
          className="relative overflow-hidden pb-20 pt-10 lg:pb-28 lg:pt-14"
          style={{ background: "#0a352f" }}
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

          <div className="relative z-10 mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:space-y-10 lg:px-8">
            {services.map((service, index) => {
              const isReversed = index % 2 === 1
              return (
                <div key={service.id} id={service.id} className="scroll-mt-28">
                  <Reveal delay={index % 2 === 0 ? 0 : 60}>
                    <article className="group relative grid grid-cols-1 overflow-hidden rounded-[26px] border border-white/10 bg-[#031814] shadow-[0_24px_70px_rgba(0,0,0,0.28)] transition-colors duration-300 hover:border-primary/35 lg:grid-cols-2">
                      {/* Media Side */}
                      <div
                        className={`relative min-h-[240px] overflow-hidden bg-black/60 sm:min-h-[300px] lg:min-h-[380px] ${
                          isReversed ? "lg:order-2" : "lg:order-1"
                        }`}
                      >
                        {service.imageSrc && (
                          <Image
                            src={service.imageSrc}
                            alt={service.title}
                            fill
                            sizes="(min-width: 1024px) 45vw, 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        )}

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031814] via-transparent to-transparent opacity-90 lg:hidden" />

                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-y-0 z-10 hidden w-24 lg:block ${
                            isReversed
                              ? "left-0 bg-gradient-to-l from-transparent via-[#031814]/80 to-[#031814]"
                              : "right-0 bg-gradient-to-r from-transparent via-[#031814]/80 to-[#031814]"
                          }`}
                        />

                        <span
                          className={`absolute top-5 z-20 rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-primary-foreground ${
                            isReversed ? "right-5" : "left-5"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Content Side — Clean & Minimal like Home "Projects that shipped." */}
                      <div
                        className={`relative z-20 flex flex-col justify-center p-6 sm:p-8 lg:p-12 ${
                          isReversed ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                          {service.title.split(" ")[0]} · Service
                        </span>

                        <h2 className="mb-4 font-heading text-xl font-extrabold leading-tight text-foreground sm:text-2xl lg:text-3xl">
                          {service.title}
                        </h2>

                        <p className="mb-6 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                          {service.description}
                        </p>

                        <div className="mb-7 flex flex-wrap gap-2">
                          {(service.deliverables ?? []).slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-muted"
                            >
                              {tag.split(" ").slice(0, 4).join(" ")}
                            </span>
                          ))}
                        </div>

                        <Link
                          href="/contact"
                          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-transform duration-200 hover:translate-x-0.5"
                        >
                          Discuss a Similar Project <ArrowRight className="size-4" />
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                </div>
              )
            })}
          </div>

          <WaveDivider fill="#04201c" className="relative z-10 mt-14" />
        </section>

        {/* 3. Open Editorial CTA */}
        <section className="relative overflow-hidden py-16 lg:py-24" style={{ background: "#04201c" }}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-[110px]"
            style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
          />
          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-[36px]">
                Ready to Discuss Your Brand&apos;s <span className="text-gradient-gold">Growth Objectives?</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Connect with our team to map out a clear roadmap for creative production, advertising, and digital engineering tailored to your business.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-primary to-[#c68c12] px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_rgba(228,172,35,0.35)] transition-transform hover:-translate-y-0.5"
                >
                  Contact Our Team
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-8 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/12"
                >
                  Explore Product Suites
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
