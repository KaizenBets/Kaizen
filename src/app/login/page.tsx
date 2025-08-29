'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import PhoneAuth from '@/components/auth/PhoneAuth'
import { auth } from '@/lib/supabase'

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Check if user is already authenticated
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { session } = await auth.getSession()
        if (session) {
          router.push('/') // Redirect to home if already logged in
          return
        }
      } catch (err) {
        console.error('Auth check error:', err)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [router])

  const handleAuthSuccess = () => {
    router.push('/') // Redirect to home page after successful login
  }

  const handleAuthError = (errorMessage: string) => {
    setError(errorMessage)
    // Clear error after 5 seconds
    setTimeout(() => setError(null), 5000)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="auth-spinner-large"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Refractal background spheres */}
      <div className="refractal-bg">
        <div className="sphere"></div>
        <div className="sphere"></div>
        <div className="sphere"></div>
        <div className="sphere"></div>
        <div className="sphere"></div>
        <div className="sphere"></div>
      </div>

      {/* Fractal overlay */}
      <div className="fractal-overlay"></div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="flex-shrink-0 pt-8 pb-4">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => router.push('/')}
                className="text-white/60 hover:text-white transition-colors text-sm font-light"
              >
                ← Back to Home
              </button>
              <div className="spherical-menu px-6 py-3">
                <span className="text-sm font-light text-white/80">LOGIN</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main login content */}
        <main className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-md">
            {/* Login card */}
            <div className="glass-strong rounded-3xl p-8 md:p-10">
              {/* Title */}
              <div className="text-center mb-8">
                <h1 className="title-large text-2xl md:text-3xl mb-2">
                  Welcome
                </h1>
                <h2 className="title-large gradient-sync text-xl md:text-2xl mb-4">
                  Back
                </h2>
                <p className="text-white/60 text-sm">
                  Enter your phone number to continue
                </p>
              </div>

              {/* Global error display */}
              {error && (
                <div className="auth-error mb-6">
                  {error}
                </div>
              )}

              {/* Phone authentication component */}
              <PhoneAuth
                onSuccess={handleAuthSuccess}
                onError={handleAuthError}
              />

              {/* Footer text */}
              <div className="mt-8 text-center">
                <p className="text-xs text-white/40">
                  By continuing, you agree to our{' '}
                  <button className="text-white/60 hover:text-white transition-colors underline">
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button className="text-white/60 hover:text-white transition-colors underline">
                    Privacy Policy
                  </button>
                </p>
              </div>
            </div>

            {/* Additional help */}
            <div className="mt-6 text-center">
              <p className="text-white/40 text-sm">
                Need help?{' '}
                <button className="text-white/60 hover:text-white transition-colors">
                  Contact Support
                </button>
              </p>
            </div>
          </div>
        </main>

        {/* Bottom branding */}
        <footer className="flex-shrink-0 pb-8">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <div className="spherical-menu inline-flex px-6 py-3">
                <span className="text-xs font-light gradient-sync">
                  SECURE LOGIN
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
