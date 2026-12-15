import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const projectWindows = [
  {
    title: "Branding",
    message: "Your brand should feel unmistakably yours.",
    image: "/images/services/branding.jpeg",
    alt: "Brand identity campaign artwork",
    className:
      "left-[36%] top-[1%] z-10 h-[37%] w-[62%] sm:left-[38%] sm:w-[60%]",
    sizes: "(min-width: 1280px) 430px, (min-width: 768px) 38vw, 65vw",
  },
  {
    title: "Social Media",
    message: "Content that starts real conversations.",
    image: "/images/services/social-media-management.jpeg",
    alt: "Social media campaign artwork",
    className:
      "left-[2%] top-[14%] z-20 h-[55%] w-[57%] sm:left-[3%] sm:w-[56%]",
    sizes: "(min-width: 1280px) 410px, (min-width: 768px) 36vw, 60vw",
  },
  {
    title: "Paid Ads",
    message: "Campaigns built to turn attention into action.",
    image: "/images/services/paid-ads.jpeg",
    alt: "Paid advertising campaign artwork",
    className:
      "left-[38%] top-[31%] z-30 h-[35%] w-[58%] sm:left-[40%] sm:w-[56%]",
    sizes: "(min-width: 1280px) 410px, (min-width: 768px) 36vw, 60vw",
  },
  {
    title: "Video Editing",
    message: "Stories shaped frame by frame.",
    image: "/images/services/video-editing.jpeg",
    alt: "Video editing project timeline",
    className:
      "left-[4%] top-[51%] z-40 h-[38%] w-[57%] sm:left-[5%] sm:w-[56%]",
    sizes: "(min-width: 1280px) 410px, (min-width: 768px) 36vw, 60vw",
  },
  {
    title: "Web Development",
    message: "Digital experiences built for growth.",
    image: "/images/services/web-dev.jpeg",
    alt: "Code editor displaying web development work",
    className:
      "left-[37%] top-[62%] z-50 h-[37%] w-[61%] sm:left-[39%] sm:w-[60%]",
    sizes: "(min-width: 1280px) 440px, (min-width: 768px) 38vw, 64vw",
  },
]

function ProjectWindow({
  title,
  message,
  image,
  alt,
  className,
  sizes,
}: (typeof projectWindows)[number]) {
  return (
    <div
      className={`group absolute overflow-hidden rounded-t-[10px] rounded-b-md border border-white/75 bg-[#f7f8f6] shadow-[0_20px_55px_rgba(0,0,0,0.42)] transition-transform duration-300 ease-out hover:z-[60] hover:scale-[1.035] hover:shadow-[0_28px_70px_rgba(0,0,0,0.5)] ${className}`}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-black/10 px-2.5 sm:h-8 sm:px-3">
        <span className="size-2 rounded-full bg-[#ff6a63]" />
        <span className="size-2 rounded-full bg-[#ffc34d]" />
        <span className="size-2 rounded-full bg-[#54cb77]" />
        <span className="ml-2 truncate text-[9px] font-semibold tracking-wide text-[#26312e] sm:text-[10px]">
          {title}
        </span>
      </div>
      <div className="relative h-[calc(100%-1.75rem)] sm:h-[calc(100%-2rem)]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-[filter,transform] duration-300 ease-out group-hover:scale-105 group-hover:blur-[3px]"
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#031814]/40 px-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <p className="max-w-[30ch] text-center text-xs font-medium leading-relaxed text-white sm:text-sm group-hover:animate-[typeReveal_0.9s_steps(45,end)_both]">
            {message}
          </p>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#04201c] pb-28 pt-28 sm:pt-32 lg:flex lg:min-h-[min(92svh,760px)] lg:items-start lg:pb-4 lg:pt-[190px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 42% 60% at 79% 38%, rgba(19,80,68,0.32), transparent 76%), linear-gradient(118deg, #06211d 0%, #031a17 54%, #06231e 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-20 -z-10 size-[30rem] rounded-full border border-white/[0.035] sm:size-[42rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-36 -z-10 size-[22rem] rounded-full border border-primary/[0.08] sm:size-[32rem]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8 lg:px-4">
        <div className="relative z-20 max-w-[580px] py-5 lg:py-0">
          <h1 className="font-heading text-[clamp(2.25rem,3.1vw,3.45rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-foreground">
            We Build{" "}
            <span className="relative inline-block whitespace-normal text-gradient-gold sm:whitespace-nowrap">
              Digital Solutions
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-primary/80"
              />
            </span>
            {" "}
            <br className="hidden sm:block" />
            That{" "}
            <span className="text-gradient-gold">Move Businesses</span> Forward.
          </h1>

          <p className="mt-5 max-w-[510px] text-sm leading-6 text-muted sm:mt-6 sm:text-[15px] sm:leading-7">
            We build innovative platforms that connect businesses, customers,
            and partners, making complex digital marketing feel practical,
            modern, and effortless.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-br from-primary to-[#c68c12] px-5 text-[13px] font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(228,172,35,0.38)] sm:px-6"
            >
              Explore Our Services
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/[0.025] px-5 text-[13px] font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary/10 sm:px-6"
            >
              Start a Project
            </Link>
          </div>

        </div>

        <div
          role="group"
          aria-label="Examples of Agurafi's creative and digital services"
          className="relative mx-auto h-[min(90vw,440px)] w-full max-w-[700px] sm:h-[480px] lg:ml-auto lg:h-[500px] xl:h-[520px]"
        >
          {projectWindows.map((project) => (
            <ProjectWindow key={project.title} {...project} />
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 sm:h-28">
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 44C300 112 590 135 880 105C1110 81 1290 43 1440 50V150H0V44Z"
            fill="#0b302a"
          />
          <path
            d="M0 78C315 137 600 151 905 124C1130 104 1308 71 1440 76V150H0V78Z"
            fill="#031814"
          />
        </svg>
      </div>
    </section>
  )
}
