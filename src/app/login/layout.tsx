'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Spinner } from '@nextui-org/react'
import { useAuth } from '@/context/AuthContext'

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const router = useRouter()
    const { user, authLoading } = useAuth()

    useEffect(() => {
        if (Object.keys(user.authUser ?? {}).length > 0) {
            router.push('/dashboard')
        }
    }, [user, router])

    if (authLoading || Object.keys(user.authUser).length > 0) {
        return (
            <main className='w-screen h-dvh overflow-hidden flex items-center justify-center bg-white'>
                <Spinner label='Loading...' color='primary' size='lg' />
            </main>
        )
    }

    return (
        <div>
            {children}
        </div>
    )
}