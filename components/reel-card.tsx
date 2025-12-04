"use client"

import { useState } from "react"
import { Heart, Share2, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface ReelCardProps {
  id: string
  title: string
  creator: string
  category: string
  difficulty: "beginner" | "intermediate" | "advanced"
  views: number
  likes: number
  isLiked?: boolean
  onLike?: () => void
}

export function ReelCard({
  id,
  title,
  creator,
  category,
  difficulty,
  views,
  likes,
  isLiked = false,
  onLike,
}: ReelCardProps) {
  const [liked, setLiked] = useState(isLiked)
  const [likeCount, setLikeCount] = useState(likes)

  const handleLike = () => {
    setLiked(!liked)
    setLikeCount(liked ? likeCount - 1 : likeCount + 1)
    onLike?.()
  }

  const difficultyColors = {
    beginner: "bg-green-100 text-green-800",
    intermediate: "bg-yellow-100 text-yellow-800",
    advanced: "bg-red-100 text-red-800",
  }

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="aspect-video bg-muted relative group cursor-pointer">
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
            <div className="w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-t-8 border-t-white ml-1" />
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex gap-2 mb-2">
          <Badge variant="secondary" className={difficultyColors[difficulty]}>
            {difficulty}
          </Badge>
          <Badge variant="outline">{category}</Badge>
        </div>

        <h3 className="font-semibold text-card-foreground mb-2 line-clamp-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">by {creator}</p>

        <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
          <span>{views.toLocaleString()} views</span>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleLike} className={liked ? "text-destructive" : ""}>
            <Heart className="w-4 h-4 mr-1" fill={liked ? "currentColor" : "none"} />
            {likeCount}
          </Button>
          <Button variant="ghost" size="sm">
            <MessageCircle className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
