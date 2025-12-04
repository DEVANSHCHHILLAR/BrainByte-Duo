"use client"

interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlockedAt?: Date
  locked?: boolean
}

interface AchievementBadgeProps {
  achievement: Achievement
  size?: "sm" | "md" | "lg"
}

export function AchievementBadge({ achievement, size = "md" }: AchievementBadgeProps) {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-20 h-20",
    lg: "w-24 h-24",
  }

  return (
    <div className="text-center">
      <div
        className={`${sizeClasses[size]} mx-auto rounded-full flex items-center justify-center mb-2 text-2xl font-bold transition-transform hover:scale-110 ${
          achievement.locked
            ? "bg-muted text-muted-foreground"
            : "bg-gradient-to-br from-yellow-300 to-yellow-600 text-white shadow-lg"
        }`}
      >
        {achievement.icon}
      </div>
      <p className="font-semibold text-sm">{achievement.name}</p>
      <p className="text-xs text-muted-foreground">{achievement.description}</p>
      {achievement.unlockedAt && (
        <p className="text-xs text-primary mt-1">{new Date(achievement.unlockedAt).toLocaleDateString()}</p>
      )}
    </div>
  )
}
