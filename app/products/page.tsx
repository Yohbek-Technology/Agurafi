import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ProductsPageShowcase } from "@/components/products-page-showcase"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "Products & Packages | AGURAFI Digital Marketing",
  description:
    "Explore Agurafi's specialized digital products—pre-packaged brand systems, video production suites, social acquisition engines, performance ad launchpads, and web applications.",
}

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="bg-[#031814] pt-20 lg:pt-[5.5rem]">
        <ProductsPageShowcase />

        <section
          aria-labelledby="products-cta-title"
          className="border-t border-white/10 bg-[#031814] py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="relative overflow-hidden rounded-3xl border border-primary/20 bg-[#0a352f] p-6 shadow-xl sm:p-10 lg:p-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 size-52 rounded-full border border-primary/15"
              />

              <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
                <div>
                  <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase text-primary sm:text-xs">
                    <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
                    Your next growth move
                  </p>
                  <h2
                    id="products-cta-title"
                    className="max-w-[16ch] font-heading text-3xl font-extrabold leading-tight text-foreground text-balance sm:text-4xl lg:text-[42px]"
                  >
                    Ready to Accelerate Your <span className="text-gradient-gold">Growth?</span>
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted text-pretty sm:text-base">
                    Connect directly with our creative directors and technical leads to launch your customized brand,
                    social, or digital solution in days.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href="/contact"
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Start a Project
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                    <Link
                      href="/about"
                      className="inline-flex min-h-12 items-center rounded-full border border-white/20 bg-[#06241f] px-6 text-sm font-semibold text-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Learn About Our Team
                    </Link>
                  </div>
                </div>

                <div className="relative mx-auto aspect-[1.08] w-full max-w-[420px]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-3 rounded-3xl border border-white/10 bg-[#06241f]"
                  />
                  <div className="absolute left-0 top-0 h-[68%] w-[72%] overflow-hidden rounded-2xl border border-white/15 bg-[#031814] shadow-xl">
                    <Image
                      src="/images/services/branding.jpeg"
                      alt=""
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 25vw, 80vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute bottom-0 right-0 h-[68%] w-[72%] overflow-hidden rounded-2xl border border-white/15 bg-[#031814] shadow-xl">
                    <Image
                      src="/images/services/web-dev.jpeg"
                      alt=""
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 25vw, 80vw"
                      className="object-cover"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute left-[38%] top-[40%] flex size-14 items-center justify-center rounded-full border-4 border-[#0a352f] bg-primary text-primary-foreground shadow-lg sm:size-16"
                  >
                    <ArrowRight className="size-5" />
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
