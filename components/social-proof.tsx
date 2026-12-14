import Image from "next/image"
import { Share2 } from "lucide-react"
import { teamMembers } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function SocialProof() {
  return (
    <section
      id="team-preview"
      className="relative overflow-hidden py-20 pb-28 lg:py-28 lg:pb-36"
      style={{ background: "#031814" }}
    >
      {/* Subtle dot overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(rgba(228,172,35,0.3) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-foreground text-balance">
            The people behind{" "}
            <span className="text-gradient-gold">Agurafi.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted text-pretty">
            A dedicated team of creative directors, engineers, videographers, and strategists.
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
