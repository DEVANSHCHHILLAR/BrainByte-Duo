import { auth } from "@clerk/nextjs/server"
import { generateText } from "ai"

// Mock data for demonstration
const mockReels = [
  {
    id: "1",
    title: "React Hooks Explained",
    category: "React",
    difficulty: "beginner",
    tags: ["hooks", "state", "functional"],
    views: 12500,
    likes: 845,
  },
  {
    id: "2",
    title: "CSS Grid Layout Tricks",
    category: "CSS",
    difficulty: "intermediate",
    tags: ["grid", "layout", "css3"],
    views: 8932,
    likes: 512,
  },
  {
    id: "3",
    title: "TypeScript Generics Deep Dive",
    category: "TypeScript",
    difficulty: "advanced",
    tags: ["generics", "types", "typescript"],
    views: 5200,
    likes: 423,
  },
  {
    id: "4",
    title: "Next.js Image Optimization",
    category: "Next.js",
    difficulty: "beginner",
    tags: ["nextjs", "performance", "images"],
    views: 9800,
    likes: 678,
  },
  {
    id: "5",
    title: "Testing React Components",
    category: "Testing",
    difficulty: "intermediate",
    tags: ["testing", "jest", "react-testing-library"],
    views: 7100,
    likes: 405,
  },
]

const userPreferences = {
  preferredCategories: ["React", "Next.js", "JavaScript"],
  preferredDifficulty: "intermediate",
  completedTopics: ["hooks", "useState", "useEffect"],
  learningPath: "full-stack-development",
}

export async function GET(request: Request) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Use AI to generate personalized recommendations
    const { text: recommendationResponse } = await generateText({
      model: "openai/gpt-4-mini",
      prompt: `You are a personalized learning recommendation engine. Given the following:

User Preferences:
- Preferred Categories: ${userPreferences.preferredCategories.join(", ")}
- Preferred Difficulty: ${userPreferences.preferredDifficulty}
- Completed Topics: ${userPreferences.completedTopics.join(", ")}
- Learning Path: ${userPreferences.learningPath}

Available Reels:
${mockReels
  .map(
    (r) => `- ${r.title} (${r.category}, ${r.difficulty}) - Tags: ${r.tags.join(", ")} - Popularity: ${r.likes} likes`,
  )
  .join("\n")}

Please rank these reels by relevance for this learner. Return a JSON array with reel IDs in order of recommendation, with a brief reason for each.
Format: [{"reelId": "1", "reason": "Matches learning path"}, ...]

Return ONLY the JSON array, no other text.`,
    })

    let recommendations = []
    try {
      recommendations = JSON.parse(recommendationResponse)
    } catch {
      // Fallback if AI parsing fails
      recommendations = mockReels
        .sort((a, b) => b.likes - a.likes)
        .map((r) => ({ reelId: r.id, reason: "Popular content" }))
    }

    // Return reels with recommendation metadata
    const recommendedReels = recommendations
      .map((rec: any) => {
        const reel = mockReels.find((r) => r.id === rec.reelId)
        return reel ? { ...reel, recommendationReason: rec.reason } : null
      })
      .filter(Boolean)

    return Response.json({ reels: recommendedReels })
  } catch (error) {
    console.error("[v0] Recommendation engine error:", error)
    return Response.json({ error: "Failed to generate recommendations" }, { status: 500 })
  }
}
