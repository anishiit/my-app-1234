import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import LoginForm from "@/components/login-form"
import { authOptions } from "@/lib/auth"

export default async function HomePage() {
  const session = await getServerSession(authOptions)

  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Task Manager</h2>
          <p className="mt-2 text-center text-sm text-gray-600">Sign in to manage your tasks</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
