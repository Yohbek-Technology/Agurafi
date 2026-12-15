import type { Metadata } from "next"
import Image from "next/image"
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact Us | AGURAFI Digital Marketing",
  description:
    "Get in touch with Agurafi Digital Marketing in Addis Ababa. Discuss your project, request a marketing roadmap, or inquire about our services.",
}

const officeAddress = "Bole Olympia, Addis Ababa, Ethiopia"
const officeMapUrl =
  "https://maps.google.com/maps?q=Bole+Olympia%2C+Addis+Ababa%2C+Ethiopia&t=&z=15&ie=UTF8&iwloc=&output=embed"

const contactChannels = [
  {
    icon: Mail,
    title: "Email Us",
    value: "agurafidigtalmarketing@gmail.com",
    href: "mailto:agurafidigtalmarketing@gmail.com",
  },
  {
    icon: Phone,
    title: "Call Direct",
    value: "+251 95 346 4729",
    href: "tel:+251953464729",
  },
  {
    icon: MapPin,
    title: "Office Location",
    value: officeAddress,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress)}`,
  },
]

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="overflow-hidden bg-[#031814]">
        <section
          className="relative isolate min-h-[420px] overflow-hidden bg-[#04201c] pb-36 pt-28 sm:min-h-[460px] sm:pt-32 lg:min-h-[500px] lg:pt-40"
        >
          <Image
            src="/images/about/agurafi-digital-vision.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_42%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#04201c]/75" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-[#031814]/45" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl">
              <h1 className="font-heading text-4xl font-extrabold leading-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
                Contact us
              </h1>
            </Reveal>
          </div>
        </section>

        <section className="relative bg-[#031814] pb-10 sm:pb-14">
          <div className="relative z-10 mx-auto -mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#06241f] shadow-[0_30px_90px_rgba(0,0,0,0.38)] lg:grid-cols-[0.88fr_1.12fr]">
              <aside aria-labelledby="contact-info-title" className="bg-[#0a352f] p-6 sm:p-7 lg:p-8">
                <Reveal>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                    Direct channels
                  </span>
                  <h2 id="contact-info-title" className="mt-2 font-heading text-2xl font-extrabold text-foreground">
                    Get in touch
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Have a question or a project in mind? We would love to hear from you.
                  </p>

                  <div className="mt-6 space-y-4">
                    {contactChannels.map((item) => (
                      <div key={item.title} className="flex items-start gap-3.5">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-foreground">
                          <item.icon aria-hidden="true" className="size-5" />
                        </span>
                        <div className="min-w-0 pt-0.5">
                          <h3 className="font-heading text-sm font-bold text-foreground">{item.title}</h3>
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="mt-1.5 inline-block break-all text-sm font-semibold text-foreground hover:text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                          >
                            {item.value}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5 space-y-3">
                    <h3 className="font-heading text-sm font-bold text-foreground">Working hours &amp; response</h3>
                    <div className="flex items-start gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-primary">
                        <Clock aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-foreground">Monday – Saturday</p>
                        <p className="text-xs text-muted">9:00 AM – 6:00 PM EAT</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-primary">
                        <CheckCircle2 aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-foreground">24-Hour Response</p>
                        <p className="text-xs text-muted">Tailored roadmap &amp; clear scope within one business day.</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </aside>

              <section aria-labelledby="contact-form-title" className="bg-[#06241f] p-6 sm:p-7 lg:p-8">
                <Reveal delay={60}>
                  <div className="mb-4">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                      Project inquiry
                    </span>
                    <h2 id="contact-form-title" className="mt-2 font-heading text-2xl font-extrabold text-foreground">
                      Send us a message
                    </h2>
                  </div>
                  <ContactForm variant="embedded" />
                </Reveal>
              </section>
            </div>
          </div>

          <div className="mt-8 overflow-hidden border-y border-white/10">
            <h2 className="sr-only">Our Addis Ababa Office</h2>
            <iframe
              title="Agurafi Digital Marketing Office - Bole Olympia, Addis Ababa"
              src={officeMapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "contrast(1.05) saturate(1.1)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[300px] w-full sm:h-[360px] lg:h-[420px]"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
