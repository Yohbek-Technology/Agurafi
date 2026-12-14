"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Play,
  Volume2,
  VolumeX,
  Clapperboard,
  Share2,
  Sparkles,
  ArrowRight,
  Maximize2,
  X,
  Film,
  CheckCircle2,
} from "lucide-react"
import { Reveal } from "@/components/reveal"
import { videos, type Video } from "@/data/videos"

export interface VideoModalPayload {
  video: Video
  currentTime: number
  isMuted: boolean
  wasPlaying: boolean
  syncBack: (time: number, isPlaying: boolean) => void
}

export interface VideoCardProps {
  src: string
  poster?: string
  tag?: string
  title: string
  description?: string
  clientContext?: string
  icon?: typeof Clapperboard
  videoObj?: Video
  onOpenModal?: (payload: VideoModalPayload) => void
}

export function VideoCard({
  src,
  poster,
  tag = "Creative Production",
  title,
  clientContext = "Agurafi Production Showcase",
  icon,
  videoObj,
  onOpenModal,
}: VideoCardProps) {
  const Icon =
    icon ||
    (tag?.toLowerCase().includes("creator") || tag?.toLowerCase().includes("social")
      ? Share2
      : tag?.toLowerCase().includes("creative")
        ? Sparkles
        : Clapperboard)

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

    // Immediately pause inline video to prevent duplicate playback & sound
    if (currentVideo) {
      currentVideo.pause()
      setIsPlaying(false)
    }

    if (onOpenModal && videoObj) {
      onOpenModal({
        video: videoObj,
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
  }

  const effectivePoster = poster || src.replace(/\.[^/.]+$/, ".jpg")

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#0a352f]/90 to-[#041d19]/95 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
      {/* Top Meta Details - No "Real Production" badge, clean expand option */}
      <div className="mb-3.5 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary/20 text-accent">
            <Icon className="size-3.5" />
          </span>
          <span className="text-xs font-bold text-foreground">{tag}</span>
        </div>

        {onOpenModal && (
          <button
            type="button"
            onClick={handleExpand}
            aria-label={`Expand ${title} into theater modal`}
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-muted hover:border-primary/40 hover:bg-primary/10 hover:text-accent transition-all"
          >
            <Maximize2 className="size-3" />
            <span>Expand</span>
          </button>
        )}
      </div>

      {/* Video Player Display - Equal Heights */}
      <div
        className="relative mx-auto h-[380px] sm:h-[420px] aspect-[9/16] w-full max-w-[320px] sm:max-w-[340px] cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-black/80 shadow-2xl"
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src={src}
          poster={effectivePoster}
          playsInline
          loop
          muted={isMuted}
          preload="metadata"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Ambient Dark Gradient Overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

        {/* Central Play/Pause Watermark Overlay (shows when paused) */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[1px] transition-all">
            <div className="flex size-14 items-center justify-center rounded-full border-2 border-primary/80 bg-primary/30 text-white shadow-[0_0_25px_rgba(228,172,35,0.45)] transition-transform hover:scale-110 active:scale-95">
              <Play className="ml-1 size-6 fill-white text-white" />
            </div>
          </div>
        )}

        {/* Floating Sound Toggle Control */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="absolute top-3 right-3 z-20 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-all hover:bg-black/90 hover:scale-105 active:scale-95"
        >
          {isMuted ? <VolumeX className="size-4 text-muted-foreground" /> : <Volume2 className="size-4 text-accent" />}
        </button>

        {/* Playback Badge on Video */}
        <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-white">
          <div className="flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-0.5 backdrop-blur-md border border-white/10 text-[10.5px]">
            <span className="size-1.5 rounded-full bg-primary" />
            <span className="font-medium text-white/90">{isPlaying ? "Playing" : "Click to Play"}</span>
          </div>
          <span className="text-[10px] text-white/70 bg-black/50 px-2 py-0.5 rounded backdrop-blur-md">
            HD 1080p
          </span>
        </div>
      </div>

      {/* Simplified Bottom Text - Clean, Concise, and Balanced */}
      <div className="mt-3.5 pt-2.5 border-t border-white/5">
        <h3 className="font-heading text-sm sm:text-base font-bold text-foreground group-hover:text-accent transition-colors line-clamp-1">
          {title}
        </h3>
        <p className="mt-1 text-xs text-muted line-clamp-1">
          {clientContext}
        </p>
      </div>
    </div>
  )
}

export function VideoShowcase({ items = videos }: { items?: Video[] } = {}) {
  const displayVideos = (items || videos).slice(0, 4)
  const [activeModalPayload, setActiveModalPayload] = useState<VideoModalPayload | null>(null)
  const modalVideoRef = useRef<HTMLVideoElement>(null)

  // Lock body scroll when modal is open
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

  // Sync initial currentTime & start playback immediately from the same spot
  useEffect(() => {
    if (activeModalPayload && modalVideoRef.current) {
      const vid = modalVideoRef.current
      vid.currentTime = activeModalPayload.currentTime || 0
      vid.muted = activeModalPayload.isMuted
      vid.play().catch(() => {})
    }
  }, [activeModalPayload])

  // Close modal and sync time back to inline card
  const closeModal = () => {
    if (!activeModalPayload) return
    const modalVid = modalVideoRef.current
    const finalTime = modalVid ? modalVid.currentTime : activeModalPayload.currentTime
    const wasPlaying = modalVid ? !modalVid.paused : false

    if (modalVid) {
      modalVid.pause()
    }

    activeModalPayload.syncBack(finalTime, wasPlaying)
    setActiveModalPayload(null)
  }

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeModalPayload])

  const handleModalLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (activeModalPayload) {
      e.currentTarget.currentTime = activeModalPayload.currentTime || 0
      e.currentTarget.muted = activeModalPayload.isMuted
      e.currentTarget.play().catch(() => {})
    }
  }

  return (
    <section
      id="work-in-action"
      className="relative py-20 lg:py-24 overflow-hidden"
      style={{ background: "#021310" }}
    >
      {/* Subtle Ambient Glow & Dot Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(rgba(228,172,35,0.3) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[520px] rounded-full opacity-10 blur-[120px]"
        style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-balance font-heading text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-foreground">
            Our Work in <span className="text-gradient-gold">Action</span>
          </h2>
          <p className="mt-3 text-pretty text-sm sm:text-base leading-relaxed text-muted">
            Real client shoots and social productions by the Agurafi team.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 max-w-7xl mx-auto">
          {displayVideos.map((video, index) => (
            <Reveal key={video.id} delay={((index % 4) + 1) * 40}>
              <VideoCard
                src={video.url}
                poster={video.poster}
                tag={video.tag}
                title={video.title}
                description={video.description}
                clientContext={video.clientContext}
                videoObj={video}
                onOpenModal={(payload) => setActiveModalPayload(payload)}
              />
            </Reveal>
          ))}
        </div>

        {/* Call to Action: View All Videos */}
        <Reveal delay={200} className="mt-12 sm:mt-14 flex justify-center">
          <Link
            href="/videos"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-primary to-[#c68c12] px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(228,172,35,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>View All Videos</span>
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      {/* Lightbox / Video Modal */}
      {activeModalPayload && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModalPayload.video.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md animate-in fade-in duration-200"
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
                  <h3 className="font-heading text-sm sm:text-base font-bold text-foreground">
                    {activeModalPayload.video.title}
                  </h3>
                  <p className="text-[11px] text-muted">{activeModalPayload.video.clientContext}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-muted hover:bg-white/10 hover:text-foreground transition-all"
              >
                <X className="size-4.5" />
              </button>
            </div>

            {/* Modal Video Player with Seamless Continued Playback */}
            <div className="relative flex flex-1 items-center justify-center bg-black/90 p-2 sm:p-4">
              <video
                ref={modalVideoRef}
                src={activeModalPayload.video.url}
                poster={activeModalPayload.video.poster || activeModalPayload.video.url.replace(/\.[^/.]+$/, ".jpg")}
                controls
                playsInline
                preload="metadata"
                onLoadedMetadata={handleModalLoadedMetadata}
                className="max-h-[65vh] w-auto max-w-full aspect-[9/16] rounded-xl object-contain shadow-2xl"
              />
            </div>

            {/* Modal Footer Description */}
            {activeModalPayload.video.description && (
              <div className="border-t border-white/10 bg-white/[0.02] px-5 py-3.5 text-xs text-muted flex items-start gap-2">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span>{activeModalPayload.video.description}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
