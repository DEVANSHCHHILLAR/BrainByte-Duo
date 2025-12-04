"use client"

import { useEffect, useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LevelProgress } from "@/components/level-progress"
import { StreakTracker } from "@/components/streak-tracker"
import { AchievementBadge } from "@/components/achievement-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { SignedIn } from "@clerk/nextjs"

interface GamificationStats {
  currentLevel: number
  currentPoints: number
  pointsToNextLevel: number
  currentStreak: number
  bestStreak: number
  totalPoints: number
  achievements: any[]
  badges: any[]
}

export default function ProfilePage() {
  const [stats, setStats] = useState<GamificationStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/gamification/stats")
        if (!response.ok) throw new Error("Failed to fetch stats")
        const data = await response.json()
        setStats(data)
      } catch (error) {
        console.error("[v0] Fetch gamification stats error:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    )
  }

  if (!stats) {
    return <div className="text-center py-12">Failed to load profile</div>
  }

  return (
    <SignedIn>
      <div className="min-h-screen bg-background">
        <Navbar />
        {/* Header */}
        <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-3xl font-bold text-primary">Profile</h1>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="progress" className="w-full">
            <TabsList className="mb-8">
              <TabsTrigger value="progress">Progress</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
            </TabsList>

            <TabsContent value="progress">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main stats */}
                <div className="lg:col-span-2 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Learning Statistics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Points</p>
                          <p className="text-3xl font-bold text-primary">{stats.totalPoints.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Current Level</p>
                          <p className="text-3xl font-bold text-secondary">{stats.currentLevel}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <LevelProgress
                    currentLevel={stats.currentLevel}
                    currentPoints={stats.currentPoints}
                    pointsToNextLevel={stats.pointsToNextLevel}
                  />
                </div>

                {/* Sidebar */}
                <div>
                  <StreakTracker currentStreak={stats.currentStreak} bestStreak={stats.bestStreak} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="achievements">
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Achievements</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                    {stats.achievements.map((achievement) => (
                      <AchievementBadge key={achievement.id} achievement={achievement} size="md" />
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-6">Active Badges</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {stats.badges.map((badge) => (
                      <Card key={badge.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold">{badge.name}</h3>
                            <span className="text-sm font-medium text-primary">+{badge.reward} pts</span>
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-muted-foreground">
                                {badge.progress} / {badge.goal}
                              </span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div
                                className="bg-primary h-2 rounded-full transition-all"
                                style={{
                                  width: `${(badge.progress / badge.goal) * 100}%`,
                                }}
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </SignedIn>
  )
}
