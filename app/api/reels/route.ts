import { auth } from "@clerk/nextjs/server"

const mockReels = [
  {
    id: "1",
    title: "React Hooks Explained",
    description: "Master React Hooks in 60 seconds",
    category: "React",
    difficulty: "beginner" as const,
    videoUrl: "/react-hooks-tutorial.jpg",
    creator: "John Dev",
    views: 12500,
    likes: 845,
  },
  {
    id: "2",
    title: "CSS Grid Layout Tricks",
    description: "Advanced CSS Grid techniques",
    category: "CSS",
    difficulty: "intermediate" as const,
    videoUrl: "/css-grid-layout.jpg",
    creator: "Sarah Code",
    views: 8932,
    likes: 512,
  },
]

export async function GET(request: Request) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    return Response.json({ reels: mockReels })
  } catch (error) {
    console.error("[v0] Fetch reels error:", error)
    return Response.json({ error: "Failed to fetch reels" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const video = formData.get("video") as File
    const title = formData.get("title") as string
    const category = formData.get("category") as string

    if (!video || !title || !category) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    // In a real app, upload video to storage service here
    console.log("[v0] New reel upload:", { title, category, videoSize: video.size })

    const newReel = {
      id: Math.random().toString(36).substring(7),
      title,
      category,
      creator: "Current User",
      views: 0,
      likes: 0,
      description: formData.get("description") as string,
      difficulty: formData.get("difficulty") as string,
      videoUrl: "/uploaded-video.mp4",
    }

    return Response.json({ reel: newReel }, { status: 201 })
  } catch (error) {
    console.error("[v0] Create reel error:", error)
    return Response.json({ error: "Failed to create reel" }, { status: 500 })
  }
}
