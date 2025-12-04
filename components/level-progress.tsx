"use client"

import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap } from "lucide-react"

interface LevelProgressProps {
  currentLevel: number
  currentPoints: number
  pointsToNextLevel: number
}

export function LevelProgress({ currentLevel, currentPoints, pointsToNextLevel }: LevelProgressProps) {
  const progressPercentage = (currentPoints / pointsToNextLevel) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          Level {currentLevel}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Progress to Level {currentLevel + 1}</span>
            <span className="text-sm text-muted-foreground">
              {currentPoints} / {pointsToNextLevel}
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
        <p className="text-xs text-muted-foreground">{Math.round(progressPercentage)}% complete</p>
      </CardContent>
    </Card>
  )
}
