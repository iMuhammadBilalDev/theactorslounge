'use client'

import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Link } from '@nextui-org/link'
import { Button } from '@nextui-org/button'
import { useSlideInCanvas } from '@/ui/SlideInCanvas'
import { initialCheckoutState, updateAction } from '@/features/checkout/checkout.session'
import { useStateMachine } from 'little-state-machine'
import { toast } from 'sonner'
import { CiCircleCheck } from 'react-icons/ci'

const LogoutButton = () => {
	const router = useRouter()
	const pathname = usePathname()
	const { handleLogout } = useAuth()

	const [isLoading, setIsLoading] = useState(false)
	const { isCanvasOpen, setIsCanvasOpen } = useSlideInCanvas()

	const { state, actions } = useStateMachine({ updateAction })

	const handleLogoutPress = async (e) => {
		setIsLoading(true)

		try {
			await handleLogout()

			actions.updateAction(initialCheckoutState.Checkout)

			if (isCanvasOpen) {
				setIsCanvasOpen(false)
			}

			toast('You have signed out!', {
                icon: <CiCircleCheck size={24} color="green" />,
            })

			// TODO (Talha): If I'm on dashboard and I log out, it should take me to home page (not login).
			if (pathname.includes("dashboard")) {
				router.push('/')
			}
		} catch (err) {
			console.error('Error signing out:', err)
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<>
			<Link
				as="button"
				className="whitespace-nowrap text-xs hover:underline hidden lg:block"
				disabled={isLoading}
				onPress={handleLogoutPress}
			>
				{isLoading ? 'Signing Out...' : 'Sign Out'}
			</Link>
			<div className='w-full flex'>
				<Button
					className="w-full justify-start px-0 block lg:hidden"
					color="primary"
					radius="sm"
					size="md"
					variant="solid"
					isDisabled={isLoading}
					type='button'
					onPress={handleLogoutPress}
				>
					{isLoading ? 'Signing Out...' : 'Sign Out'}
				</Button>
			</div>
		</>
	)
}

export default LogoutButton
