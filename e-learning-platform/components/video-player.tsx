"use client"

import { useState, useEffect, useRef } from "react"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader2 } from "lucide-react"

interface YTPlayerInstance {
  getCurrentTime: () => number
  getDuration: () => number
}

interface YTNamespace {
  Player: new (
    elementId: string,
    options: {
      videoId: string
      height: string
      width: string
      playerVars?: { autoplay?: number; modestbranding?: number; rel?: number }
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void
        onStateChange?: (event: { data: number }) => void
        onError?: () => void
      }
    }
  ) => YTPlayerInstance
  PlayerState: {
    PLAYING: number
  }
}

interface VideoPlayerProps {
  url: string
  onComplete: () => void
  onProgress?: (percent: number) => void
}

export function VideoPlayer({ url, onComplete, onProgress }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [player, setPlayer] = useState<YTPlayerInstance | null>(null)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const containerIdRef = useRef<string>("")

  const getVideoId = (videoUrl: string) => {
    try {
      const urlObj = new URL(videoUrl)
      if (urlObj.hostname === "youtu.be") {
        return urlObj.pathname.slice(1)
      }
      return urlObj.searchParams.get("v")
    } catch {
      return null
    }
  }

  const videoId = getVideoId(url)
  containerIdRef.current = `youtube-player-${videoId}`

  useEffect(() => {
    if (!videoId) return

    let isMounted = true

    const initPlayer = () => {
      if (!isMounted || !window.YT || !window.YT.Player) return
      const target = document.getElementById(containerIdRef.current)
      if (!target) return

      new window.YT.Player(containerIdRef.current, {
        videoId,
        height: "100%",
        width: "100%",
        playerVars: {
          autoplay: 0,
          modestbranding: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (!isMounted) return
            setPlayer(event.target)
            setIsLoading(false)
          },
          onStateChange: (event) => {
            if (!isMounted) return
            setIsPlaying(event.data === window.YT?.PlayerState.PLAYING)
          },
          onError: () => {
            if (!isMounted) return
            setError("Failed to load video. Please check your connection and try again.")
            setIsLoading(false)
          },
        },
      })
    }

    if (window.YT && window.YT.Player) {
      initPlayer()
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      )
      if (!existingScript) {
        const tag = document.createElement("script")
        tag.src = "https://www.youtube.com/iframe_api"
        const firstScriptTag = document.getElementsByTagName("script")[0]
        firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag)
      }

      const previousReady = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.()
        initPlayer()
      }
    }

    return () => {
      isMounted = false
    }
  }, [videoId])

  useEffect(() => {
    if (player && isPlaying) {
      const interval = setInterval(() => {
        const currentTime = player.getCurrentTime()
        const duration = player.getDuration()
        if (!duration) return
        const calculatedProgress = (currentTime / duration) * 100

        setProgress(calculatedProgress)
        onProgress?.(calculatedProgress)

        if (calculatedProgress >= 95) {
          onComplete()
          clearInterval(interval)
        }
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [player, isPlaying, onComplete, onProgress])

  if (!videoId) {
    return (
      <Alert variant="destructive" className="rounded-sm">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Invalid video URL. Please provide a valid YouTube video URL.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-video w-full border border-border bg-secondary/70 overflow-hidden rounded-sm">
        {isLoading && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin stroke-[1.5]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.12em]">
              Loading lesson...
            </span>
          </div>
        )}
        {error ? (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
            <p className="text-sm text-destructive max-w-md">{error}</p>
          </div>
        ) : (
          <div id={containerIdRef.current} className="w-full h-full" />
        )}
      </div>
      <div className="flex items-center gap-3">
        <Progress value={progress} className="h-1 flex-1 rounded-none bg-secondary" />
        <span className="text-[11px] font-mono text-muted-foreground tabular-nums w-10 text-right">
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  )
}

declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}
