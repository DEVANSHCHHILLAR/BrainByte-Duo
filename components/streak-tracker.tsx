"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Flame } from "lucide-react"

interface StreakTrackerProps {
  currentStreak: number
  bestStreak: number
  onClaimDaily?: () => void
}

export function StreakTracker({ currentStreak, bestStreak, onClaimDaily }: StreakTrackerProps) {
  const [canClaim, setCanClaim] = useState(false)
  const [nextClaimTime, setNextClaimTime] = useState<Date | null>(null)

  useEffect(() => {
    const lastClaim = localStorage.getItem("lastDailyClaim")
    if (lastClaim) {
      const lastClaimDate = new Date(lastClaim)
      const now = new Date()
      const nextDay = new Date(lastClaimDate)
      nextDay.setDate(nextDay.getDate() + 1)

      if (now >= nextDay) {
        setCanClaim(true)
      } else {
        setCanClaim(false)
        setNextClaimTime(nextDay)
      }
    } else {
      setCanClaim(true)
    }
  }, [])

  const handleClaim = () => {
    localStorage.setItem("lastDailyClaim", new Date().toISOString())
    setCanClaim(false)
    onClaimDaily?.()

    const nextDay = new Date()
    nextDay.setDate(nextDay.getDate() + 1)
    setNextClaimTime(nextDay)
  }

  const formatTimeUntilClaim = () => {
    if (!nextClaimTime) return ""
    const hours = nextClaimTime.getHours()
    const minutes = nextClaimTime.getMinutes()
    return `${hours}h ${minutes}m`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-orange-500" />
          Daily Streak
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Current Streak</p>
            <p className="text-3xl font-bold text-orange-500">{currentStreak}</p>
            <p className="text-xs text-muted-foreground">days</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Best Streak</p>
            <p className="text-3xl font-bold text-primary">{bestStreak}</p>
            <p className="text-xs text-muted-foreground">days</p>
          </div>
        </div>

        {canClaim ? (
          <Button onClick={handleClaim} className="w-full bg-primary hover:bg-primary/90">
            Claim Daily Reward
          </Button>
        ) : (
          <div className="p-3 bg-muted rounded-lg text-center">
            <p className="text-sm text-muted-foreground">Next reward in {formatTimeUntilClaim()}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
