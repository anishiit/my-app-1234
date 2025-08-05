import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { updateTask, deleteTask } from "@/lib/task-service"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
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

    const success = await updateTask(params.id, taskData, session.user.email)

    if (!success) {
      return NextResponse.json({ error: "Task not found or unauthorized" }, { status: 404 })
    }

    return NextResponse.json({ message: "Task updated successfully" })
  } catch (error) {
    console.error("Update task error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const success = await deleteTask(params.id, session.user.email)

    if (!success) {
      return NextResponse.json({ error: "Task not found or unauthorized" }, { status: 404 })
    }

    return NextResponse.json({ message: "Task deleted successfully" })
  } catch (error) {
    console.error("Delete task error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
