"use client"

import { useState, useRef, useEffect } from "react"
import {
  Play,
  Volume2,
  VolumeX,
  Maximize2,
  X,
  Clapperboard,
  Share2,
  Sparkles,
  Film,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  GalleryHorizontal,
} from "lucide-react"
import { Reveal } from "@/components/reveal"
import { WaveDivider } from "@/components/wave-divider"
import { videos, type Video } from "@/data/videos"

const CATEGORIES = [
  "All Videos",
  "Commercial",
  "Social & Creator",
  "Corporate & Event",
  "Motion & 3D",
  "Promotional",
] as const

type Category = (typeof CATEGORIES)[number]

type SlidePosition = "previous" | "active" | "next" | "hidden-left" | "hidden-right"

const slidePositionClasses: Record<SlidePosition, string> = {
  previous: "-translate-x-[152%] z-10 opacity-70",
  active: "-translate-x-1/2 z-20 opacity-100",
  next: "translate-x-[52%] z-10 opacity-70",
  "hidden-left": "-translate-x-[252%] z-0 opacity-0",
  "hidden-right": "translate-x-[252%] z-0 opacity-0",
}

function getSlidePosition(index: number, current: number, total: number): SlidePosition {
  if (total === 1) return "active"
  const offset = (index - current + total) % total
  if (offset === 0) return "active"
  if (offset === 1) return "next"
  if (offset === total - 1) return "previous"
  return offset < total / 2 ? "hidden-right" : "hidden-left"
}

export interface VideoGalleryModalPayload {
  video: Video
  currentTime: number
  isMuted: boolean
  wasPlaying: boolean
  syncBack?: (time: number, isPlaying: boolean) => void
}

export function VideoGallery() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All Videos")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showGrid, setShowGrid] = useState(false)
  const [activeModalPayload, setActiveModalPayload] = useState<VideoGalleryModalPayload | null>(null)
  const modalVideoRef = useRef<HTMLVideoElement>(null)

  const filteredVideos =
    selectedCategory === "All Videos"
      ? videos
      : videos.filter((video) => video.category === selectedCategory)

  const safeIndex = filteredVideos.length > 0 ? currentIndex % filteredVideos.length : 0

  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category)
    setCurrentIndex(0)
  }

  const prevSlide = () => {
    if (filteredVideos.length < 2) return
    setCurrentIndex((i) => (i - 1 + filteredVideos.length) % filteredVideos.length)
  }

  const nextSlide = () => {
    if (filteredVideos.length < 2) return
    setCurrentIndex((i) => (i + 1) % filteredVideos.length)
  }

  // Modal prev/next navigation across filteredVideos
  const activeModalIndex = activeModalPayload
    ? filteredVideos.findIndex((v) => v.id === activeModalPayload.video.id)
    : -1

  const openModalByIndex = (index: number) => {
    if (filteredVideos.length === 0) return
    const normalized = (index + filteredVideos.length) % filteredVideos.length
    const nextVideo = filteredVideos[normalized]
    setCurrentIndex(normalized)
    setActiveModalPayload({
      video: nextVideo,
      currentTime: 0,
      isMuted: false,
      wasPlaying: true,
    })
  }

  const prevModalVideo = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (activeModalIndex === -1) return
    openModalByIndex(activeModalIndex - 1)
  }

  const nextModalVideo = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (activeModalIndex === -1) return
    openModalByIndex(activeModalIndex + 1)
  }

  useEffect(() => {
    if (activeModalPayload) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [activeModalPayload])

  useEffect(() => {
    if (activeModalPayload && modalVideoRef.current) {
      const vid = modalVideoRef.current
      vid.currentTime = activeModalPayload.currentTime || 0
      vid.muted = activeModalPayload.isMuted
      vid.play().catch(() => {})
    }
  }, [activeModalPayload])

  const closeModal = () => {
    if (!activeModalPayload) return
    const modalVid = modalVideoRef.current
    const finalTime = modalVid ? modalVid.currentTime : activeModalPayload.currentTime
    const wasPlaying = modalVid ? !modalVid.paused : false

    if (modalVid) {
      modalVid.pause()
    }

    activeModalPayload.syncBack?.(finalTime, wasPlaying)
    setActiveModalPayload(null)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeModalPayload) return
      if (e.key === "Escape") {
        closeModal()
      } else if (e.key === "ArrowLeft" && activeModalIndex !== -1) {
        openModalByIndex(activeModalIndex - 1)
      } else if (e.key === "ArrowRight" && activeModalIndex !== -1) {
        openModalByIndex(activeModalIndex + 1)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeModalPayload, activeModalIndex])

  const handleModalLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (activeModalPayload) {
      e.currentTarget.currentTime = activeModalPayload.currentTime || 0
      e.currentTarget.muted = activeModalPayload.isMuted
      e.currentTarget.play().catch(() => {})
    }
  }

  return (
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
        {/* Header + View Switch Button */}
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              Featured Reels
            </span>
            <h2 className="font-heading text-2xl font-extrabold leading-tight text-foreground sm:text-3xl lg:text-[38px]">
              Productions that <span className="text-gradient-gold">performed.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-accent"
          >
            {showGrid ? (
              <>
                <GalleryHorizontal className="size-3.5 text-primary" />
                <span>Carousel View</span>
              </>
            ) : (
              <>
                <LayoutGrid className="size-3.5 text-primary" />
                <span>View All Grid ({filteredVideos.length})</span>
              </>
            )}
          </button>
        </Reveal>

        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap items-center gap-2 sm:gap-2.5">
          {CATEGORIES.map((category) => {
            const count =
              category === "All Videos"
                ? videos.length
                : videos.filter((v) => v.category === category).length

            if (category !== "All Videos" && count === 0) return null

            const isSelected = selectedCategory === category

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`group inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-sm ${
                  isSelected
                    ? "bg-gradient-to-br from-primary to-[#c68c12] text-primary-foreground shadow-[0_6px_20px_rgba(228,172,35,0.35)]"
                    : "border border-white/10 bg-[#04201c] text-muted hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] ${
                    isSelected
                      ? "bg-black/25 text-primary-foreground"
                      : "bg-white/10 text-muted group-hover:text-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Carousel View (Default: All 10 videos in "Projects that shipped." design) OR Grid View on button click */}
        {!showGrid ? (
          <div>
            <div className="relative mx-auto h-[580px] w-full overflow-hidden sm:h-[600px] lg:h-[440px]">
              {filteredVideos.map((video, index) => {
                const position = getSlidePosition(index, safeIndex, filteredVideos.length)
                const isActive = position === "active"
                const poster = video.poster || video.url.replace(/\.[^/.]+$/, ".jpg")

                return (
                  <article
                    key={video.id}
                    aria-hidden={!isActive}
                    className={`absolute left-1/2 top-0 h-full w-[84%] transition-[translate,opacity] duration-200 ease-out sm:w-[80%] ${slidePositionClasses[position]} ${
                      !isActive ? "pointer-events-none" : ""
                    }`}
                  >
                    <div className="relative grid h-full grid-cols-1 overflow-hidden rounded-[26px] border border-white/10 bg-[#04201c] shadow-[0_24px_70px_rgba(0,0,0,0.35)] lg:grid-cols-2">
                      {/* Left: Video Preview Frame */}
                      <div className="relative min-h-[240px] overflow-hidden bg-black lg:min-h-0">
                        <video
                          src={video.url}
                          poster={poster}
                          playsInline
                          muted
                          preload="metadata"
                          className="size-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04201c] via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/20 lg:to-[#04201c]" />
                        <span className="absolute left-5 top-5 z-10 rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-primary-foreground">
                          {String(index + 1).padStart(2, "0")} / {String(filteredVideos.length).padStart(2, "0")}
                        </span>
                        {isActive && (
                          <button
                            type="button"
                            onClick={() => openModalByIndex(index)}
                            aria-label={`Play ${video.title} in theater mode`}
                            className="absolute left-1/2 top-1/2 z-20 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-primary/80 bg-primary/30 text-white shadow-[0_0_25px_rgba(228,172,35,0.45)] backdrop-blur-sm transition-transform hover:scale-110"
                          >
                            <Play className="ml-1 size-6 fill-white text-white" />
                          </button>
                        )}
                      </div>

                      {/* Right: Editorial Details */}
                      <div className="relative flex flex-col justify-center bg-[#04201c] p-6 sm:p-8 lg:p-10">
                        <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                          {video.category || "Featured"} · {video.tag || "Showcase"}
                        </span>
                        <h3 className="mb-3 font-heading text-xl font-extrabold leading-tight text-foreground sm:text-2xl lg:text-3xl">
                          {video.title}
                        </h3>
                        <p className="mb-6 max-w-md text-sm leading-relaxed text-muted">
                          {video.description || video.clientContext}
                        </p>

                        {video.clientContext && (
                          <div className="mb-6 flex flex-wrap gap-2">
                            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-muted">
                              {video.clientContext}
                            </span>
                            <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-medium text-accent">
                              HD 1080p
                            </span>
                          </div>
                        )}

                        {isActive && (
                          <button
                            type="button"
                            onClick={() => openModalByIndex(index)}
                            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-transform duration-200 hover:translate-x-0.5"
                          >
                            <Maximize2 className="size-4" />
                            Watch Video
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}

              {filteredVideos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous video"
                    className="absolute left-3 top-1/2 z-40 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#031814] text-white shadow-lg transition-transform duration-200 hover:scale-105"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next video"
                    className="absolute right-3 top-1/2 z-40 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#031814] text-white shadow-lg transition-transform duration-200 hover:scale-105"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>

            {/* Dot Indicators for All Videos in Carousel */}
            {filteredVideos.length > 1 && (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
                {filteredVideos.map((v, i) => {
                  const isCurrent = safeIndex === i
                  return (
                    <button
                      key={v.id}
                      type="button"
                      aria-label={`Go to video ${i + 1}`}
                      onClick={() => setCurrentIndex(i)}
                      className={`rounded-full transition-all duration-150 ${
                        isCurrent ? "h-2 w-8 bg-primary" : "size-2 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  )
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
            {filteredVideos.map((video, index) => (
              <Reveal key={video.id} delay={((index % 3) + 1) * 50}>
                <GalleryCard
                  video={video}
                  onOpenModal={(payload) => setActiveModalPayload(payload)}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <WaveDivider fill="#04201c" className="relative z-10 mt-12" />

      {/* Lightbox / Video Modal with Front & Back Video Switch Buttons */}
      {activeModalPayload && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModalPayload.video.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-in fade-in duration-200 sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#06241f] via-[#041a16] to-[#02100d] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-lg bg-primary/20 text-accent">
                  <Film className="size-4" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-foreground sm:text-base">
                    {activeModalPayload.video.title}
                  </h3>
                  <p className="text-[11px] text-muted">
                    {activeModalIndex !== -1
                      ? `${activeModalIndex + 1} / ${filteredVideos.length} · `
                      : ""}
                    {activeModalPayload.video.clientContext}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-muted transition-all hover:bg-white/10 hover:text-foreground"
              >
                <X className="size-4.5" />
              </button>
            </div>

            {/* Modal Video Player + Front / Back Switch Buttons */}
            <div className="relative flex flex-1 items-center justify-center bg-black/90 p-2 sm:p-4">
              {filteredVideos.length > 1 && (
                <button
                  type="button"
                  onClick={prevModalVideo}
                  aria-label="Previous video"
                  className="absolute left-3 top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-primary/60 hover:bg-black/90 sm:left-5 sm:size-11"
                >
                  <ChevronLeft className="size-5" />
                </button>
              )}

              <video
                key={activeModalPayload.video.id}
                ref={modalVideoRef}
                src={activeModalPayload.video.url}
                poster={
                  activeModalPayload.video.poster ||
                  activeModalPayload.video.url.replace(/\.[^/.]+$/, ".jpg")
                }
                controls
                playsInline
                preload="metadata"
                onLoadedMetadata={handleModalLoadedMetadata}
                className="aspect-[9/16] max-h-[65vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />

              {filteredVideos.length > 1 && (
                <button
                  type="button"
                  onClick={nextModalVideo}
                  aria-label="Next video"
                  className="absolute right-3 top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-primary/60 hover:bg-black/90 sm:right-5 sm:size-11"
                >
                  <ChevronRight className="size-5" />
                </button>
              )}
            </div>

            {/* Modal Footer Description + Mobile-Friendly Prev/Next Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.02] px-5 py-3.5 text-xs text-muted">
              <div className="flex items-start gap-2">
                {activeModalPayload.video.description && (
                  <>
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{activeModalPayload.video.description}</span>
                  </>
                )}
              </div>

              {filteredVideos.length > 1 && (
                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevModalVideo}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-accent"
                  >
                    <ChevronLeft className="size-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={nextModalVideo}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-accent"
                  >
                    Next
                    <ChevronRight className="size-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

interface GalleryCardProps {
  video: Video
  onOpenModal: (payload: VideoGalleryModalPayload) => void
}

function GalleryCard({ video, onOpenModal }: GalleryCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const handleExpand = (e: React.MouseEvent) => {
    e.stopPropagation()
    const currentVideo = videoRef.current
    const currentTime = currentVideo ? currentVideo.currentTime : 0
    const wasPlaying = currentVideo ? !currentVideo.paused : isPlaying

    if (currentVideo) {
      currentVideo.pause()
      setIsPlaying(false)
    }

    onOpenModal({
      video,
      currentTime,
      isMuted,
      wasPlaying,
      syncBack: (finalTime: number, shouldResume: boolean) => {
        if (videoRef.current) {
          videoRef.current.currentTime = finalTime
          if (shouldResume) {
            videoRef.current.play().catch(() => {})
            setIsPlaying(true)
          } else {
            videoRef.current.pause()
            setIsPlaying(false)
          }
        }
      },
    })
  }

  const poster = video.poster || video.url.replace(/\.[^/.]+$/, ".jpg")

  const Icon =
    video.tag?.toLowerCase().includes("creator") || video.tag?.toLowerCase().includes("social")
      ? Share2
      : video.tag?.toLowerCase().includes("creative") || video.tag?.toLowerCase().includes("motion")
        ? Sparkles
        : Clapperboard

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/10 bg-[#04201c] p-4 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 sm:p-5">
      <div className="mb-3.5 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary/20 text-accent">
            <Icon className="size-3.5" />
          </span>
          <span className="text-xs font-bold text-foreground">
            {video.tag || "Production Showcase"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleExpand}
          aria-label={`Expand ${video.title} into theater modal`}
          className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-muted transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-accent"
        >
          <Maximize2 className="size-3" />
          <span>Expand</span>
        </button>
      </div>

      <div
        className="relative mx-auto aspect-[9/16] h-[400px] w-full max-w-[340px] cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-black/85 shadow-2xl sm:h-[430px]"
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src={video.url}
          poster={poster}
          playsInline
          loop
          muted={isMuted}
          preload="metadata"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />

        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[1px] transition-all">
            <div className="flex size-14 items-center justify-center rounded-full border-2 border-primary/80 bg-primary/30 text-white shadow-[0_0_25px_rgba(228,172,35,0.45)] transition-transform hover:scale-110 active:scale-95">
              <Play className="ml-1 size-6 fill-white text-white" />
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="absolute right-3 top-3 z-20 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-black/90 active:scale-95"
        >
          {isMuted ? <VolumeX className="size-4 text-muted-foreground" /> : <Volume2 className="size-4 text-accent" />}
        </button>

        <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-white">
          <div className="flex items-center gap-1.5 rounded-md border border-white/10 bg-black/60 px-2 py-0.5 text-[10.5px] backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-primary" />
            <span className="font-medium text-white/90">{isPlaying ? "Playing" : "Click to Play"}</span>
          </div>
          <span className="rounded bg-black/50 px-2 py-0.5 text-[10px] text-white/70 backdrop-blur-md">
            HD 1080p
          </span>
        </div>
      </div>

      <div className="mt-4 border-t border-white/5 pt-3">
        <h3 className="line-clamp-1 font-heading text-sm font-bold text-foreground transition-colors group-hover:text-accent sm:text-base">
          {video.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
          {video.description || video.clientContext || "Agurafi Production Showcase"}
        </p>

        <div className="mt-3.5 flex items-center justify-between border-t border-white/5 pt-2.5">
          <span className="font-mono text-[11px] text-accent/80">
            {video.category || "Production"}
          </span>
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-accent"
          >
            <span>{isPlaying ? "Pause" : "Watch Reel"}</span>
            <Play className={`size-3 ${isPlaying ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>
    </div>
  )
}
