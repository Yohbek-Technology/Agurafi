import type { Metadata } from "next"
import { Mail, Phone, MapPin, ShieldCheck, ExternalLink } from "lucide-react"
import { FaInstagram, FaTiktok } from "react-icons/fa6"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { WaveDivider } from "@/components/wave-divider"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact Us | AGURAFI Digital Marketing",
  description:
    "Get in touch with Agurafi Digital Marketing in Addis Ababa. Discuss your project, request a marketing roadmap, or inquire about our services.",
}

const contactChannels = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send inquiries or project briefs directly to our team.",
    value: "agurafidigtalmarketing@gmail.com",
    href: "mailto:agurafidigtalmarketing@gmail.com",
  },
  {
    icon: Phone,
    title: "Call Direct",
    description: "Speak with our team Monday through Saturday.",
    value: "+251 95 346 4729",
    href: "tel:+251953464729",
  },
  {
    icon: MapPin,
    title: "Office Location",
    description: "Bole Olympia, Addis Ababa, Ethiopia.",
    value: "Bole Olympia, Addis Ababa, Ethiopia",
    href: "https://www.google.com/maps/search/?api=1&query=Bole+Olympia,+Addis+Ababa,+Ethiopia",
  },
]

const expectations = [
  {
    step: "01",
    title: "Quick Review",
    description: "We review your inquiry within 24 business hours.",
  },
  {
    step: "02",
    title: "Discovery Call",
    description: "We connect to align on your goals and timeline.",
  },
  {
    step: "03",
    title: "Clear Proposal",
    description: "You receive a clear scope, budget, and roadmap.",
  },
]

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        {/* 1. Contact Hero — Clean #04201c surface matching Home */}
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
                Get in Touch
              </span>
              <h1 className="font-heading text-3xl font-extrabold leading-[1.1] text-foreground text-balance sm:text-4xl lg:text-[46px]">
                Let&apos;s build your{" "}
                <span className="text-gradient-gold">growth engine.</span>
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Whether you need paid ads, branding, video production, or a modern website, our team is ready to help.
              </p>
            </Reveal>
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

        {/* 2. Contact Channels + Form Section */}
        <section
          className="relative overflow-hidden py-14 lg:py-20"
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
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Direct Info & Expectations */}
              <div className="space-y-6 lg:col-span-5">
                <Reveal>
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                      Direct Channels
                    </span>
                    <h2 className="font-heading text-xl font-extrabold text-foreground sm:text-2xl">
                      Reach our team directly
                    </h2>
                  </div>

                  <div className="mt-5 space-y-3">
                    {contactChannels.map((item) => (
                      <div
                        key={item.title}
                        className="group flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#04201c] p-4 transition-colors duration-200 hover:border-primary/40"
                      >
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-accent">
                          <item.icon className="size-4.5" />
                        </div>
                        <div>
                          <h3 className="font-heading text-xs font-bold text-foreground">{item.title}</h3>
                          <p className="text-[11px] text-muted">{item.description}</p>
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="mt-1 inline-block break-all text-xs font-semibold text-accent hover:underline"
                          >
                            {item.value}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Social Channels */}
                  <div className="mt-5 rounded-2xl border border-white/10 bg-[#04201c] p-4">
                    <h3 className="font-heading text-xs font-bold text-foreground">
                      Social Channels
                    </h3>
                    <div className="mt-3 flex items-center gap-2.5">
                      <a
                        href="https://www.instagram.com/agurafi_digitalmarketing?igsh=anh5ZHY4ZGxiMmpt&igsi=anh5ZHY4ZGxiMmpt"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] px-3.5 py-2 text-xs font-semibold text-white transition-transform hover:scale-105"
                      >
                        <FaInstagram className="size-3.5 text-white" />
                        Instagram
                      </a>
                      <a
                        href="https://www.tiktok.com/@agurafidigitalmarketing?_r=1&_t=ZS-98vgRwyQPXs"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-xl border border-[#25F4EE]/40 bg-[#010101] px-3.5 py-2 text-xs font-semibold text-white transition-transform hover:scale-105 hover:border-[#FE2C55]"
                      >
                        <FaTiktok className="size-3.5 text-white" />
                        TikTok
                      </a>
                    </div>
                  </div>
                </Reveal>

                {/* What Happens Next */}
                <Reveal delay={100}>
                  <div className="rounded-2xl border border-white/10 bg-[#04201c] p-5 sm:p-6">
                    <h3 className="mb-4 font-heading text-sm font-bold text-foreground">
                      What Happens Next
                    </h3>

                    <div className="space-y-3">
                      {expectations.map((step) => (
                        <div key={step.step} className="flex items-start gap-3">
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary/20 font-heading text-[11px] font-bold text-accent">
                            {step.step}
                          </span>
                          <div>
                            <h4 className="text-xs font-bold text-foreground">{step.title}</h4>
                            <p className="text-[11px] leading-relaxed text-muted">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[11px] text-muted">
                      <ShieldCheck className="size-3.5 shrink-0 text-primary" />
                      <span>Confidentiality guaranteed for all inquiries.</span>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7">
                <Reveal delay={60}>
                  <div className="mb-4">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                      Project Inquiry
                    </span>
                    <h2 className="mt-1 font-heading text-xl font-extrabold text-foreground sm:text-2xl">
                      Send us a message
                    </h2>
                  </div>
                  <ContactForm variant="white" />
                </Reveal>
              </div>
            </div>
          </div>

          <WaveDivider fill="#0a352f" className="relative z-10 mt-14" />
        </section>

        {/* 3. Office Map Section */}
        <section
          className="relative overflow-hidden py-14 lg:py-20"
          style={{ background: "#0a352f" }}
        >
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="overflow-hidden rounded-[26px] border border-white/10 bg-[#031814] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:p-6">
                <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-foreground">
                        Our Addis Ababa Office
                      </h3>
                      <p className="text-xs text-muted">
                        Bole Olympia, Addis Ababa, Ethiopia
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Bole+Olympia,+Addis+Ababa,+Ethiopia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold text-accent transition-all hover:border-primary/60 hover:bg-primary/20"
                  >
                    Open in Google Maps
                    <ExternalLink className="size-3.5" />
                  </a>
                </div>

                <div className="relative h-[320px] w-full overflow-hidden rounded-xl border border-white/10 sm:h-[400px]">
                  <iframe
                    title="Agurafi Digital Marketing Office - Bole Olympia, Addis Ababa"
                    src="https://maps.google.com/maps?q=Bole+Olympia%2C+Addis+Ababa%2C+Ethiopia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "contrast(1.05) saturate(1.1)" }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="size-full"
                  />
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
