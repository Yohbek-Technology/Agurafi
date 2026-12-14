import Image from "next/image"
import { teamMembers } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function Team() {
  return (
    <section
      id="team"
      className="relative py-16 sm:py-20 lg:py-28 overflow-hidden"
      style={{ background: "#04201c" }}
    >
      {/* Subtle geometric dot overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(rgba(228,172,35,0.3) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
        }}
      />

      {/* Soft ambient glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] rounded-full opacity-10 blur-[120px]"
        style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="block mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            The Team
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-foreground text-balance">
            The People Behind{" "}
            <span className="text-gradient-gold">Agurafi</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted text-pretty">
            A dedicated team of creative directors, engineers, videographers, and strategists committed to elevating your brand.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 sm:gap-5">
          {teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={index * 60}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#0a352f] to-[#04201c] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40">
                {/* Photo */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/40">
                  <Image
                    src={member.imageSrc}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04201c] via-black/10 to-transparent" />
                </div>

                {/* Name + role panel with gold bottom border on hover */}
                <div
                  className="flex flex-col justify-center p-5 text-center border-b-2 transition-all duration-300"
                  style={{ borderBottomColor: "transparent" }}
                >
                  <h3 className="font-heading text-base font-bold text-foreground transition-colors group-hover:text-accent">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium leading-snug text-muted">
                    {member.role}
                  </p>
                </div>

                {/* Gold bottom border on hover — achieved via pseudo overlay */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
