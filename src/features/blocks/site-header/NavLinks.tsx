'use client'

import React from 'react'
import Link from 'next/link'
import LogoutButton from '@/app/LogoutButton'
import { useAuth } from '@/context/AuthContext'

const NavLinks: React.FC = () => {
	const { user, authLoading } = useAuth()

	return (
		<nav className='flex items-center gap-2 justify-end'>
			{((Object.keys(user.authUser).length > 0)
				&& !authLoading) &&
				<Link href="/dashboard" className="whitespace-nowrap text-xs">
					Dashboard
				</Link>
			}
			<Link href="/meet" className="hidden md:block whitespace-nowrap text-xs">
				Book A Discovery Call
			</Link>
			<Link href="/contact" className="hidden md:block whitespace-nowrap text-xs">
				Contact Us
			</Link>

			{((Object.keys(user.authUser).length > 0)
				&& !authLoading) ? (
				<LogoutButton />
			) : (
				<Link href="/login" className="whitespace-nowrap text-xs">
					Login
				</Link>
			)}

		</nav>
	)
}

export default NavLinks
