import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { authOptions } from "@/lib/auth"
import TaskList from "@/components/task-list"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { getTasks } from "@/lib/task-service"
import LogoutButton from "@/components/logout-button"

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; priority?: string; page?: string }>
}) {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    redirect("/")
  }

  const params = await searchParams
  const page = Number.parseInt(params.page || "1")
  const pageSize = 5

  const { tasks, totalCount } = await getTasks({
    userEmail: session.user.email,
    status: params.status,
    priority: params.priority,
    page,
    pageSize,
  })

  const totalPages = Math.ceil(totalCount / pageSize)

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Task Dashboard</h1>
            <div className="flex space-x-4">
              <Link href="/dashboard/new">
                <Button>Add New Task</Button>
              </Link>
              <LogoutButton />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <TaskList
          tasks={tasks}
          currentPage={page}
          totalPages={totalPages}
          currentStatus={params.status}
          currentPriority={params.priority}
        />
      </main>
    </div>
  )
}
