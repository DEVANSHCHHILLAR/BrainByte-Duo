"use client"

import { useEffect, useState } from "react"
import { ReelCard } from "./reel-card"
import { Loader2 } from "lucide-react"

interface Reel {
  id: string
  title: string
  description: string
  category: string
  difficulty: "beginner" | "intermediate" | "advanced"
  creator: string
  views: number
  likes: number
  recommendationReason?: string
}

export function RecommendationFeed() {
  const [reels, setReels] = useState<Reel[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await fetch("/api/reels/recommended")
        if (!response.ok) throw new Error("Failed to fetch recommendations")
        const data = await response.json()
        setReels(data.reels)
      } catch (err) {
        console.error("[v0] Fetch recommendations error:", err)
        setError("Failed to load personalized recommendations")
      } finally {
        setLoading(false)
      }
    }

    fetchRecommendations()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    )
  }

  if (error) {
    return <div className="text-center py-12 text-destructive">{error}</div>
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">AI-Powered Recommendations</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reels.map((reel) => (
          <div key={reel.id} className="relative">
            <ReelCard {...reel} />
            {reel.recommendationReason && (
              <p className="text-xs text-muted-foreground mt-2 italic">Why: {reel.recommendationReason}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
