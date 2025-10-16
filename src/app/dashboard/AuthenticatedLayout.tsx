'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Spinner } from '@nextui-org/react'

export default function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const { user, authLoading } = useAuth()
  const router = useRouter()

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && Object.keys(user.authUser).length === 0 ) {
      router.push('/')
    }
  }, [authLoading, user, router])

  if (authLoading || Object.keys(user.authUser).length === 0) {
    return null
  }

  return <>{children}</>
}
