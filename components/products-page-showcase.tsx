"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef, type CSSProperties } from "react"
import { ArrowRight, Clock, X } from "lucide-react"
import styles from "./products-page-showcase.module.css"

interface Product {
  id: string
  title: string
  category: string
  description: string
  turnaround: string
  imageSrc: string
  tags: string[]
}

const products: Product[] = [
  {
    id: "short-form-video-suite",
    title: "Short-Form Video & Viral Reels Suite",
    category: "Video & Motion",
    description:
      "High-retention 9:16 vertical videos for TikTok, Reels, and Shorts designed to capture attention and convert viewers into followers.",
    turnaround: "3-5 Business Days",
    imageSrc: "/images/services/video-editing.jpeg",
    tags: ["12 Vertical 4K Reels", "Kinetic Motion & Sound FX", "Trend-Tested Hooks"],
  },
  {
    id: "cinematic-production-pack",
    title: "Cinematic Commercial Production Suite",
    category: "Commercial Film",
    description:
      "Broadcast-quality corporate commercial video production featuring on-location 4K camera crew, drone capture, and DaVinci color grading.",
    turnaround: "5-8 Business Days",
    imageSrc: "/images/products/cinema-rig.jpg",
    tags: ["4K Cinema Crew", "Drone Aerials", "Master Commercial + Teasers"],
  },
  {
    id: "social-growth-management",
    title: "360° Social Growth & Account Management",
    category: "Social Marketing",
    description:
      "Turnkey monthly organic growth ecosystem managing your TikTok, Instagram, and Telegram channels with daily content and community care.",
    turnaround: "Monthly Retainer",
    imageSrc: "/images/services/social-media-management.jpeg",
    tags: ["Daily Content Calendar", "Community Engagement", "Trend Adaptation"],
  },
  {
    id: "performance-ad-launchpad",
    title: "Omnichannel Performance Ad Launchpad",
    category: "Paid Acquisition",
    description:
      "Direct-response ad creative bundles engineered to maximize ROAS across Meta Ads, TikTok Ads, and Google Search campaigns.",
    turnaround: "3-5 Business Days",
    imageSrc: "/images/services/paid.jpeg",
    tags: ["10 Ad Variations", "Direct-Response Copy", "Pixel & Event Tracking"],
  },
  {
    id: "brand-identity-suite",
    title: "Enterprise Brand Identity System",
    category: "Brand Architecture",
    description:
      "Complete visual language guidelines, vector logo variants, photorealistic 3D mockups, typography standards, and brand style manual.",
    turnaround: "5-7 Business Days",
    imageSrc: "/images/services/branding.jpeg",
    tags: ["Vector & 3D Logo Suite", "Color System", "Corporate Brand Guidelines"],
  },
  {
    id: "nextjs-web-engine",
    title: "High-Velocity Next.js Web Engine",
    category: "Web Engineering",
    description:
      "Sub-second React web application engineered with modern Next.js, fluid animations, automated lead capture, and technical SEO.",
    turnaround: "1-2 Weeks",
    imageSrc: "/images/products/nextjs-engine.jpg",
    tags: ["Next.js React App", "95+ Lighthouse Score", "Lead Generation Funnel"],
  },
  {
    id: "custom-software-platform",
    title: "Custom Software & Web Application Suite",
    category: "Software Dev",
    description:
      "Scalable full-stack software platforms, client portals, and administrative dashboards tailored to streamline your business operations.",
    turnaround: "2-3 Weeks",
    imageSrc: "/images/services/web-dev.jpeg",
    tags: ["Custom Web Portal", "Admin Dashboard", "Database & API Integration"],
  },
  {
    id: "graphic-design-collateral",
    title: "Creative Graphic Design & Marketing Collateral",
    category: "Visual Design",
    description:
      "High-impact promotional graphics, corporate billboards, trade exhibition rollups, packaging, and digital display assets.",
    turnaround: "2-4 Business Days",
    imageSrc: "/images/services/graphics-design.jpeg",
    tags: ["Billboard & Rollup Graphics", "Social Banners", "Print-Ready Collateral"],
  },
  {
    id: "local-seo-dominance",
    title: "Local Search & Authority Dominance Blueprint",
    category: "Search Optimization",
    description:
      "Full Google Business Profile optimization and localized technical search positioning so customers find your brand first on Google.",
    turnaround: "5-7 Business Days",
    imageSrc: "/images/services/seo.jpeg",
    tags: ["Google Maps Top 3", "Local Citation Building", "Schema Metadata"],
  },
  {
    id: "event-media-coverage",
    title: "Live Event Media Coverage & Multi-Camera Suite",
    category: "Event Production",
    description:
      "Full-scale corporate summit, conference, and launch event media capture with multi-camera setups and fast same-day social highlights.",
    turnaround: "Event Day Delivery",
    imageSrc: "/images/branding/agurafi-team-polo.png",
    tags: ["Multi-Camera 4K Capture", "Same-Day Teaser", "Full Event Archive"],
  },
  {
    id: "influencer-creator-suite",
    title: "Creator & Influencer Campaign Suite",
    category: "Influencer Marketing",
    description:
      "End-to-end creator partnerships and viral user-generated content (UGC) campaigns connecting your brand with trusted local voices.",
    turnaround: "7-10 Business Days",
    imageSrc: "/images/branding/agurafi-audience-social.png",
    tags: ["Vetted Creator Network", "Script Direction", "Full Usage Rights"],
  },
  {
    id: "brand-rebrand-overhaul",
    title: "Comprehensive Rebrand & Market Repositioning",
    category: "Brand Strategy",
    description:
      "Complete brand modernization for established companies seeking fresh authority, new customer acquisition, and market leadership.",
    turnaround: "2-3 Weeks",
    imageSrc: "/images/services/strategy.jpeg",
    tags: ["Market Repositioning", "Visual Overhaul", "Launch Campaign Assets"],
  },
]

function ProductTile({
  product,
  onSelect,
}: {
  product: Product
  onSelect: (productId: string) => void
}) {
  return (
    <button
      type="button"
      aria-label={`Show ${product.title} in the showcase`}
      onClick={() => onSelect(product.id)}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-none border border-white/10 bg-[#09231f] text-left font-[inherit] shadow-lg shadow-black/20 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div className="relative h-44 w-full shrink-0 overflow-hidden bg-black/50 sm:h-48">
        <Image
          src={product.imageSrc}
          alt={product.title}
          fill
          unoptimized
          sizes="(min-width: 1280px) 28vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#031814]/90 px-3 py-1.5 text-[11px] font-bold uppercase text-accent">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="line-clamp-2 font-heading text-lg font-bold leading-snug text-foreground">{product.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{product.description}</p>
      </div>
    </button>
  )
}

export function ProductsPageShowcase() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const storyRef = useRef<HTMLElement>(null)

  function openLibrary() {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }

  function closeLibrary() {
    if (dialogRef.current?.open) dialogRef.current.close()
  }

  function showProduct(productId: string) {
    const productIndex = products.findIndex((product) => product.id === productId)
    if (productIndex < 0) return

    closeLibrary()
    window.requestAnimationFrame(() => {
      const story = storyRef.current
      const title = document.getElementById(`product-title-${productId}`)
      if (!story || !title) return

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const supportsScrollTimeline = CSS.supports("animation-timeline: view()") && !reduceMotion
      const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0
      const storyTop = story.getBoundingClientRect().top + window.scrollY
      const targetTop = supportsScrollTimeline
        ? storyTop -
          window.innerHeight +
          ((productIndex + 1) / (products.length + 2)) * (story.offsetHeight + window.innerHeight)
        : title.getBoundingClientRect().top + window.scrollY - headerHeight

      window.scrollTo({ top: targetTop, behavior: reduceMotion ? "instant" : "smooth" })
      title.focus({ preventScroll: true })
    })
  }

  return (
    <>
      <section
        ref={storyRef}
        aria-label="Featured products"
        className={styles.productStory}
        style={{ "--story-height": `${(products.length + 1) * 100}svh` } as CSSProperties}
      >
        <div className={styles.productStage}>
          {products.map((product, index) => {
            const number = String(index + 1).padStart(2, "0")
            const tone = index % 2 === 0 ? "emerald" : "forest"

            return (
              <article
                key={product.id}
                className={styles.productCard}
                data-tone={tone}
                data-last={index === products.length - 1 ? "true" : undefined}
                aria-labelledby={`product-title-${product.id}`}
                style={
                  {
                    "--slide-start": `${(index / (products.length + 2)) * 100}%`,
                    "--slide-end": `${((index + 2) / (products.length + 2)) * 100}%`,
                  } as CSSProperties
                }
              >
                <div className={styles.productCardInner}>
                <div className={styles.productMedia}>
                  <Image
                    src={product.imageSrc}
                    alt={`${product.title} project preview`}
                    fill
                    priority={index === 0}
                    unoptimized
                    sizes="(min-width: 1024px) 54vw, 100vw"
                    className={styles.productImage}
                  />
                  <span className={styles.productNumberOnImage}>{number}</span>
                  <span className={styles.turnaroundBadge}>
                    <Clock aria-hidden="true" className="size-3" />
                    {product.turnaround}
                  </span>
                </div>

                <div className={styles.productInfo}>
                  <div className={styles.productInfoContent}>
                    <p className={styles.productCategory}>
                      {product.category}
                    </p>
                    {index === 0 ? (
                      <h1 id={`product-title-${product.id}`} tabIndex={-1} className={styles.productTitle}>
                        {product.title}
                      </h1>
                    ) : (
                      <h2 id={`product-title-${product.id}`} tabIndex={-1} className={styles.productTitle}>
                        {product.title}
                      </h2>
                    )}
                    <p className={styles.productDescription}>{product.description}</p>
                    <ul className={styles.productTags}>
                      {product.tags.map((tag) => (
                        <li key={tag} className={styles.productTag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className={styles.productActions}>
                      <Link
                        href={`/contact?product=${product.id}`}
                        className={styles.discussLink}
                      >
                        Discuss a Similar Product
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        aria-controls="product-library"
                        onClick={openLibrary}
                        className={styles.showAllButton}
                      >
                        Show All Products
                      </button>
                    </div>
                  </div>
                </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <dialog
        ref={dialogRef}
        id="product-library"
        aria-labelledby="product-library-title"
        className={styles.productDialog}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault()
            closeLibrary()
          }
        }}
      >
        <header className={styles.dialogHeader}>
          <div>
            <p className={styles.dialogEyebrow}>Agurafi Product Collection</p>
            <h2 id="product-library-title" tabIndex={-1} autoFocus className={styles.dialogTitle}>
              Explore All Products
            </h2>
          </div>
          <button
            type="button"
            onClick={closeLibrary}
            aria-label="Close all products"
            className={styles.dialogClose}
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </header>
        <div className={styles.dialogContent}>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductTile key={product.id} product={product} onSelect={showProduct} />
            ))}
          </div>
        </div>
      </dialog>
    </>
  )
}
