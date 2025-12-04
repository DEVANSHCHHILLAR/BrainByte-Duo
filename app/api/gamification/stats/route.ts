import { auth } from "@clerk/nextjs/server"

export async function GET() {
  try {
    const { userId } = await auth()

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Mock gamification stats
    const stats = {
      currentLevel: 5,
      currentPoints: 2450,
      pointsToNextLevel: 5000,
      currentStreak: 7,
      bestStreak: 21,
      totalPoints: 12450,
      achievements: [
        {
          id: "1",
          name: "First Steps",
          description: "Complete your first lesson",
          icon: "👶",
          unlockedAt: new Date("2025-11-01"),
        },
        {
          id: "2",
          name: "Week Warrior",
          description: "Maintain a 7-day streak",
          icon: "🔥",
          unlockedAt: new Date("2025-11-15"),
        },
        {
          id: "3",
          name: "Power Learner",
          description: "Complete 10 lessons",
          icon: "⚡",
          unlockedAt: new Date("2025-11-10"),
        },
        {
          id: "4",
          name: "Expert Track",
          description: "Complete an advanced lesson",
          icon: "🎓",
          locked: true,
        },
        {
          id: "5",
          name: "Speed Demon",
          description: "Complete 5 lessons in a day",
          icon: "🚀",
          locked: true,
        },
      ],
      badges: [
        {
          id: "1",
          name: "Consistency",
          progress: 7,
          goal: 30,
          reward: 500,
        },
        {
          id: "2",
          name: "Knowledge Seeker",
          progress: 15,
          goal: 100,
          reward: 1000,
        },
      ],
    }

    return Response.json(stats)
  } catch (error) {
    console.error("[v0] Gamification stats error:", error)
    return Response.json({ error: "Failed to fetch gamification stats" }, { status: 500 })
  }
}
