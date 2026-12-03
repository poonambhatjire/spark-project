import Link from "next/link"

export default function AuthCodeErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 space-y-6 border border-slate-200 text-center">
        <h1 className="text-2xl font-bold text-red-900">Link expired or invalid</h1>
        <p className="text-slate-600 text-sm">
          Your password reset or sign-in link could not be verified. Request a new
          reset email and open the latest link from that message.
        </p>
        <div className="space-y-3 text-sm">
          <Link
            href="/forgot-password"
            className="block w-full h-12 leading-[3rem] bg-red-900 hover:bg-red-800 text-white font-semibold rounded-lg"
          >
            Request new reset email
          </Link>
          <Link href="/sign-in" className="text-red-700 hover:underline font-medium">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}
