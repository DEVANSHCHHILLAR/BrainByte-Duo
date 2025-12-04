import { auth } from "@clerk/nextjs/server"

export async function POST(request: Request, { params }: { params: { reelId: string } }) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { watchedDuration, status } = body

    console.log("[v0] Progress update:", { reelId: params.reelId, status, watchedDuration })

    // Award points for completion
    let pointsEarned = 0
    if (status === "completed") {
      pointsEarned = 100 // Base points for completion
    } else if (watchedDuration) {
      pointsEarned = Math.floor(watchedDuration / 60) // 1 point per minute watched
    }

    return Response.json({
      success: true,
      progress: {
        reelId: params.reelId,
        status,
        watchedDuration,
        pointsEarned,
      },
    })
  } catch (error) {
    console.error("[v0] Update progress error:", error)
    return Response.json({ error: "Failed to update progress" }, { status: 500 })
  }
}
