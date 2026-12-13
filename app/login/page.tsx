'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { Sparkles } from 'lucide-react'
import { OAuthButtons } from '@/components/OAuthButtons'

const DEMO_EMAIL = 'demo@booked.agent'
const DEMO_PASSWORD = 'BookedDemo123!'

function LoginForm() {
  const router = useRouter()

  const [email, setEmail] = useState(DEMO_EMAIL)
  const [password, setPassword] = useState(DEMO_PASSWORD)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function loginWith(targetEmail: string, targetPassword: string) {
    setError(null)
    setLoading(true)
    const result = await signIn('credentials', {
      email: targetEmail,
      password: targetPassword,
      redirect: false,
    })
    if (!result?.ok) {
      setError('Invalid email or password')
      setLoading(false)
      return
    }
    router.push('/booked')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await loginWith(email, password)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-emerald-500 to-indigo-600 text-white font-extrabold text-base shadow-sm">
            B
          </div>
          <div className="leading-tight">
            <span className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Booked
            </span>
            <span className="block text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
              Outcome-Based AI Sales Agent
            </span>
          </div>
        </Link>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Welcome to Booked</h1>
          <p className="text-sm text-gray-500 mb-4">
            Explore the pre-seeded demo workspace or sign in below
          </p>

          <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 space-y-2.5">
            <p className="text-xs text-emerald-900 dark:text-emerald-200 leading-snug">
              <strong>Demo User Ready:</strong>{' '}
              <code className="font-mono text-[11px] bg-white dark:bg-gray-900 px-1.5 py-0.5 rounded">
                {DEMO_EMAIL}
              </code>{' '}
              /{' '}
              <code className="font-mono text-[11px] bg-white dark:bg-gray-900 px-1.5 py-0.5 rounded">
                {DEMO_PASSWORD}
              </code>
            </p>
            <button
              type="button"
              disabled={loading}
              onClick={() => void loginWith(DEMO_EMAIL, DEMO_PASSWORD)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {loading ? 'Opening Demo Workspace…' : '1-Click Sign In as Demo User →'}
            </button>
          </div>

          <OAuthButtons callbackUrl="/booked" dividerText="or sign in with email" />

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@booked.agent"
                className="w-full px-3 py-3 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-3 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-colors text-sm cursor-pointer"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-indigo-600 hover:text-indigo-700 font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 dark:bg-gray-950" />}>
      <LoginForm />
    </Suspense>
  )
}
