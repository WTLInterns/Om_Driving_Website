'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application error:', error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-gray-light">
      <div className="max-w-md mx-auto text-center p-8 bg-white rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-brand-blue-dark mb-4">
          Something went wrong!
        </h2>
        <p className="text-brand-gray-dark mb-6">
          We encountered an error while loading the page. Please try again.
        </p>
        <button
          onClick={() => reset()}
          className="bg-brand-accent text-brand-blue-dark font-bold py-3 px-6 rounded-full hover:bg-opacity-90 transition-all duration-300 mr-4"
        >
          Try again
        </button>
        <button
          onClick={() => window.location.href = '/'}
          className="bg-brand-blue-dark text-white font-bold py-3 px-6 rounded-full hover:bg-opacity-90 transition-all duration-300"
        >
          Go Home
        </button>
      </div>
    </div>
  )
}
