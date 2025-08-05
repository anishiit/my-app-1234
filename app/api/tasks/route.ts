import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { createTask } from "@/lib/task-service"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const taskData = await request.json()

    // Validate required fields
    if (!taskData.title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 })
    }

    // Validate enum values
    const validStatuses = ["pending", "in-progress", "completed"]
    const validPriorities = ["low", "medium", "high"]

    if (!validStatuses.includes(taskData.status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 })
    }

    if (!validPriorities.includes(taskData.priority)) {
      return NextResponse.json({ error: "Invalid priority" }, { status: 400 })
    }

    const taskId = await createTask(taskData, session.user.email)

    return NextResponse.json({ message: "Task created successfully", taskId }, { status: 201 })
  } catch (error) {
    console.error("Create task error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
