import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

interface TaskData {
  title: string
  description: string
  status: "pending" | "in-progress" | "completed"
  priority: "low" | "medium" | "high"
  isUrgent: boolean
}

interface GetTasksParams {
  userEmail: string
  status?: string
  priority?: string
  page: number
  pageSize: number
}

export async function getTasks({ userEmail, status, priority, page, pageSize }: GetTasksParams) {
  const db = await getDatabase()
  const collection = db.collection("tasks")

  // Build filter
  const filter: any = { userEmail }

  if (status && status !== "all") {
    filter.status = status
  }

  if (priority && priority !== "all") {
    filter.priority = priority
  }

  // Get total count for pagination
  const totalCount = await collection.countDocuments(filter)

  // Get paginated results
  const tasks = await collection
    .find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .toArray()

  return {
    tasks: tasks.map((task) => ({
      ...task,
      _id: task._id.toString(),
    })),
    totalCount,
  }
}

export async function getTaskById(id: string, userEmail: string) {
  const db = await getDatabase()
  const collection = db.collection("tasks")

  const task = await collection.findOne({
    _id: new ObjectId(id),
    userEmail,
  })

  if (!task) {
    return null
  }

  return {
    ...task,
    _id: task._id.toString(),
  }
}

export async function createTask(taskData: TaskData, userEmail: string) {
  const db = await getDatabase()
  const collection = db.collection("tasks")

  const result = await collection.insertOne({
    ...taskData,
    userEmail,
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  return result.insertedId.toString()
}

export async function updateTask(id: string, taskData: TaskData, userEmail: string) {
  const db = await getDatabase()
  const collection = db.collection("tasks")

  const result = await collection.updateOne(
    {
      _id: new ObjectId(id),
      userEmail,
    },
    {
      $set: {
        ...taskData,
        updatedAt: new Date(),
      },
    },
  )

  return result.modifiedCount > 0
}

export async function deleteTask(id: string, userEmail: string) {
  const db = await getDatabase()
  const collection = db.collection("tasks")

  const result = await collection.deleteOne({
    _id: new ObjectId(id),
    userEmail,
  })

  return result.deletedCount > 0
}
