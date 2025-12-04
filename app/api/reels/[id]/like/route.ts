import { auth } from "@clerk/nextjs/server"

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    console.log("[v0] User liked reel:", params.id)

    // In a real app, update the database here
    return Response.json({ success: true, liked: true })
  } catch (error) {
    console.error("[v0] Like reel error:", error)
    return Response.json({ error: "Failed to like reel" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    console.log("[v0] User unliked reel:", params.id)

    return Response.json({ success: true, liked: false })
  } catch (error) {
    console.error("[v0] Unlike reel error:", error)
    return Response.json({ error: "Failed to unlike reel" }, { status: 500 })
  }
}
