"use client"

import { useActionState, useEffect, useState } from "react"
import { useFormStatus } from "react-dom"
import { useRouter } from "next/navigation"
import { Button } from "@/app/components/ui/button"
import { Input } from "@/app/components/ui/input"
import Link from "next/link"
import { updatePassword } from "@/lib/auth/supabase-actions"
import { createClient } from "@/lib/supabase/client"

function SubmitButton({ disabled }: { disabled?: boolean }) {
  const { pending } = useFormStatus()
  
  return (
    <Button 
      type="submit" 
      disabled={pending || disabled}
      className="w-full h-12 bg-red-900 hover:bg-red-800 text-white font-semibold text-lg rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? "Updating..." : "Update Password"}
    </Button>
  )
}

const ResetPasswordPage = () => {
  const [state, formAction] = useActionState(updatePassword, null)
  const router = useRouter()
  const [sessionReady, setSessionReady] = useState<boolean | null>(null)
  const hasError = state?.ok === false
  const hasSuccess = state?.ok === true
  const errorId = hasError ? "reset-password-error" : undefined
  const successId = hasSuccess ? "reset-password-success" : undefined

  useEffect(() => {
    let cancelled = false
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!cancelled) setSessionReady(Boolean(user))
    })
    return () => {
      cancelled = true
    }
  }, [])

  // Redirect to dashboard on successful password update
  useEffect(() => {
    if (hasSuccess) {
      const timer = setTimeout(() => {
        router.push("/dashboard")
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [hasSuccess, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 space-y-6 border border-slate-200">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-900 mb-2">Reset Password</h1>
          <p className="text-slate-600 text-sm">
            Enter your new password below.
          </p>
        </div>

        {sessionReady === false && !hasSuccess && (
          <div
            className="text-amber-800 text-sm bg-amber-50 border border-amber-200 rounded-lg p-3"
            role="status"
          >
            No active reset session. Open the latest link from your password reset
            email, or{" "}
            <Link href="/forgot-password" className="underline font-medium">
              request a new one
            </Link>
            .
          </div>
        )}

        {hasError && (
          <div 
            id={errorId}
            className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg p-3"
            role="alert"
          >
            {state.message}
          </div>
        )}

        {hasSuccess && (
          <div 
            id={successId}
            className="text-green-600 text-sm bg-green-50 border border-green-200 rounded-lg p-3"
            role="alert"
          >
            {state.message}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-slate-700">
              New Password
            </label>
            <Input
              type="password"
              name="password"
              id="password"
              placeholder="Enter new password"
              required
              minLength={6}
              aria-invalid={hasError}
              aria-describedby={errorId}
              className="h-12 border-2 border-slate-300 text-slate-900 bg-white rounded-lg text-base placeholder:text-slate-400"
              aria-label="New password"
              disabled={sessionReady === false}
            />
            <p className="text-xs text-slate-500">
              Password must be at least 6 characters long.
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700">
              Confirm New Password
            </label>
            <Input
              type="password"
              name="confirmPassword"
              id="confirmPassword"
              placeholder="Confirm new password"
              required
              minLength={6}
              aria-invalid={hasError}
              aria-describedby={errorId}
              className="h-12 border-2 border-slate-300 text-slate-900 bg-white rounded-lg text-base placeholder:text-slate-400"
              aria-label="Confirm new password"
              disabled={sessionReady === false}
            />
          </div>

          <SubmitButton disabled={sessionReady === false} />
        </form>

        <div className="text-center">
          <div className="text-sm text-slate-600">
            Remember your password?{' '}
            <Link href="/sign-in" className="text-red-700 hover:underline font-medium">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResetPasswordPage
