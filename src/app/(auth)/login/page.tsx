import { Metadata } from "next"
import Link from "next/link"
import { LoginForm } from "@/components/forms/login-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Login - EduCore ERP",
  description: "Login to your account.",
}

export default function LoginPage() {
  return (
    <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]">
      <Card className="border-border/60 shadow-lg">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">Welcome back</CardTitle>
          <CardDescription>
            Enter your email and password to access your dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <LoginForm />
          <div className="flex flex-col space-y-2 text-center text-sm text-muted-foreground mt-2">
            <Link
              href="/forgot-password"
              className="hover:text-primary underline underline-offset-4"
            >
              Forgot your password?
            </Link>
            <div>
              Don't have an account?{" "}
              <Link
                href="/register"
                className="hover:text-primary underline underline-offset-4"
              >
                Register
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
