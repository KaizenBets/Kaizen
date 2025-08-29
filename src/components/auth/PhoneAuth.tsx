'use client'

import { useState, useEffect } from 'react'
import { auth, type AuthError } from '@/lib/supabase'

interface PhoneAuthProps {
  onSuccess?: () => void
  onError?: (error: string) => void
}

export default function PhoneAuth({ onSuccess, onError }: PhoneAuthProps) {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [countdown, setCountdown] = useState(0)

  // Countdown timer for resend OTP
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  // Format phone number as user types
  const formatPhoneNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length <= 3) return cleaned
    if (cleaned.length <= 6) return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`
  }

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!phone.trim()) return

    setLoading(true)
    setError(null)

    // Clean phone number (remove formatting)
    const cleanPhone = phone.replace(/\D/g, '')
    const formattedPhone = `+1${cleanPhone}` // Assuming US numbers, adjust as needed

    try {
      const { error } = await auth.signInWithPhone(formattedPhone)
      
      if (error) {
        setError(error.message)
        onError?.(error.message)
      } else {
        setStep('otp')
        setCountdown(60) // 60 second countdown for resend
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred'
      setError(errorMessage)
      onError?.(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!otp.trim()) return

    setLoading(true)
    setError(null)

    const cleanPhone = phone.replace(/\D/g, '')
    const formattedPhone = `+1${cleanPhone}`

    try {
      const { error } = await auth.verifyOtp(formattedPhone, otp)
      
      if (error) {
        setError(error.message)
        onError?.(error.message)
      } else {
        onSuccess?.()
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred'
      setError(errorMessage)
      onError?.(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    if (countdown > 0) return

    setLoading(true)
    setError(null)

    const cleanPhone = phone.replace(/\D/g, '')
    const formattedPhone = `+1${cleanPhone}`

    try {
      const { error } = await auth.signInWithPhone(formattedPhone)
      
      if (error) {
        setError(error.message)
        onError?.(error.message)
      } else {
        setCountdown(60)
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred'
      setError(errorMessage)
      onError?.(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    setStep('phone')
    setOtp('')
    setError(null)
  }

  if (step === 'phone') {
    return (
      <div className="w-full max-w-sm mx-auto">
        <form onSubmit={handlePhoneSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-medium text-white/80">
              Phone Number
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="text-white/60 text-sm">+1</span>
              </div>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(formatPhoneNumber(e.target.value))}
                placeholder="555-123-4567"
                className="auth-input pl-12"
                maxLength={12}
                required
                disabled={loading}
              />
            </div>
          </div>

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !phone.trim()}
            className="auth-button"
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="auth-spinner"></div>
                <span>Sending...</span>
              </div>
            ) : (
              'Send Code'
            )}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="w-full max-w-sm mx-auto">
      <form onSubmit={handleOtpSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="otp" className="block text-sm font-medium text-white/80">
            Verification Code
          </label>
          <p className="text-xs text-white/60">
            Enter the 6-digit code sent to {phone}
          </p>
          <input
            id="otp"
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="123456"
            className="auth-input text-center tracking-widest"
            maxLength={6}
            required
            disabled={loading}
          />
        </div>

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="auth-button"
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="auth-spinner"></div>
                <span>Verifying...</span>
              </div>
            ) : (
              'Verify Code'
            )}
          </button>

          <div className="flex items-center justify-between text-sm">
            <button
              type="button"
              onClick={handleBack}
              className="text-white/60 hover:text-white transition-colors"
              disabled={loading}
            >
              ← Back
            </button>

            <button
              type="button"
              onClick={handleResendOtp}
              disabled={loading || countdown > 0}
              className="text-white/60 hover:text-white transition-colors disabled:opacity-50"
            >
              {countdown > 0 ? `Resend in ${countdown}s` : 'Resend Code'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
