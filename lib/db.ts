// Database schema types for the bite-sized learning app
export interface User {
  id: string
  clerkId: string
  email: string
  username: string
  avatar?: string
  bio?: string
  role: "learner" | "creator" | "admin"
  points: number
  level: number
  createdAt: Date
}

export interface Reel {
  id: string
  creatorId: string
  title: string
  description: string
  category: string
  difficulty: "beginner" | "intermediate" | "advanced"
  videoUrl: string
  duration: number
  thumbnail?: string
  views: number
  likes: number
  completions: number
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Progress {
  id: string
  userId: string
  reelId: string
  status: "started" | "completed"
  watchedDuration: number
  completedAt?: Date
  createdAt: Date
}

export interface Gamification {
  id: string
  userId: string
  streakDays: number
  totalPointsEarned: number
  currentLevel: number
  badges: string[]
  achievements: Achievement[]
  lastActivityDate: Date
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlockedAt: Date
}

export interface Recommendation {
  reelId: string
  score: number
  reason: string
}
