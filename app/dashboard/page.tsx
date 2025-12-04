"use client"

import { useState } from "react"
import { VideoPlayer } from "@/components/video-player"
import { ReelCard } from "@/components/reel-card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Flame, Trophy } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { SignedIn } from "@clerk/nextjs"

interface Reel {
  id: string
  title: string
  description: string
  category: string
  difficulty: "beginner" | "intermediate" | "advanced"
  videoUrl: string
  creator: string
  views: number
  likes: number
  isLiked?: boolean
}

const mockReels: Reel[] = [
  {
    id: "1",
    title: "React Hooks Explained",
    description: "Master React Hooks in 60 seconds",
    category: "React",
    difficulty: "beginner",
    videoUrl: "/react-hooks-tutorial.jpg",
    creator: "John Dev",
    views: 12500,
    likes: 845,
    isLiked: false,
  },
  {
    id: "2",
    title: "CSS Grid Layout Tricks",
    description: "Advanced CSS Grid techniques",
    category: "CSS",
    difficulty: "intermediate",
    videoUrl: "/css-grid-layout.jpg",
    creator: "Sarah Code",
    views: 8932,
    likes: 512,
    isLiked: false,
  },
  {
    id: "3",
    title: "TypeScript Generics Deep Dive",
    description: "Understanding TypeScript Generics",
    category: "TypeScript",
    difficulty: "advanced",
    videoUrl: "/typescript-generics.jpg",
    creator: "Mike Expert",
    views: 5200,
    likes: 423,
    isLiked: false,
  },
]

export default function DashboardPage() {
  const [selectedReel, setSelectedReel] = useState<Reel | null>(mockReels[0])
  const [reels, setReels] = useState<Reel[]>(mockReels)
  const [streak, setStreak] = useState(7)
  const [points, setPoints] = useState(2450)

  const handleReelComplete = () => {
    console.log("[v0] Reel completed - updating progress")
    // Update completion status
  }

  return (
    <SignedIn>
      <div className="min-h-screen bg-background">
        <Navbar />
        {/* Header */}
        <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-primary">LearnBite</div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <span className="font-semibold">{streak} day streak</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold">{points} points</span>
                </div>
                <Button variant="outline">Profile</Button>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="feed" className="w-full">
            <TabsList className="mb-8">
              <TabsTrigger value="feed">Recommended Feed</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
              <TabsTrigger value="trending">Trending</TabsTrigger>
            </TabsList>

            <TabsContent value="feed">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main video player */}
                <div className="lg:col-span-2">
                  {selectedReel && (
                    <div>
                      <VideoPlayer
                        videoUrl={selectedReel.videoUrl}
                        title={selectedReel.title}
                        onComplete={handleReelComplete}
                      />
                      <div className="mt-6">
                        <h1 className="text-2xl font-bold mb-2">{selectedReel.title}</h1>
                        <p className="text-muted-foreground mb-4">{selectedReel.description}</p>
                        <p className="text-sm text-muted-foreground">
                          By {selectedReel.creator} • {selectedReel.views.toLocaleString()} views
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Sidebar with more reels */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">Up Next</h2>
                  {reels.map((reel) => (
                    <div
                      key={reel.id}
                      className="cursor-pointer transition-transform hover:scale-105"
                      onClick={() => setSelectedReel(reel)}
                    >
                      <ReelCard {...reel} />
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {["React", "Vue", "TypeScript", "CSS", "JavaScript", "Next.js", "Tailwind", "Testing"].map((cat) => (
                  <div
                    key={cat}
                    className="p-6 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 hover:shadow-md transition-shadow cursor-pointer border border-border"
                  >
                    <h3 className="font-semibold text-lg">{cat}</h3>
                    <p className="text-sm text-muted-foreground mt-2">Explore lessons</p>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="trending">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reels.map((reel) => (
                  <div key={reel.id} onClick={() => setSelectedReel(reel)}>
                    <ReelCard {...reel} />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </SignedIn>
  )
}
