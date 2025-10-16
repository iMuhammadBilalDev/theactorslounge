'use client'

import { fetchPersonDeals, findPersonById } from '@/lib/crm/person.actions'
import { createClient } from '../../utils/supabase/client'
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from 'react'
import { getUserFromSupabase } from '../../utils/supabase/getUserFromSupabase'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
	const supabase = useMemo(() => createClient(), [])
	const [authLoading, setAuthLoading] = useState(true)
	const [refreshAuth, setRefreshAuth] = useState(false)
	const [userDealsFromPipedrive, setUserDealsFromPipedrive] = useState([])
	const [user, setUser] = useState({
		authUser: {},
		userData: {},
		pipedrive: {},
	})
	const [isFetchingFromPipedrive, setIsFetchingFromPipedrive] = useState(false)

	const fetchAuthUserFromSupabase = useCallback(async () => {
		setAuthLoading(true)
		try {
			const { data } = await supabase.auth.getUser()
			if (data?.user) {
				const userData = await getUserFromSupabase(data.user.email)
				setUser((prevUser) => ({
					authUser: data.user,
					userData: userData || {},
					pipedrive: prevUser?.pipedrive || {},
				}))
			} else {
				setUser({
					authUser: {},
					userData: {},
					pipedrive: {},
				})
			}
		} catch (error) {
			console.error('Error fetching user:', error)
			setUser({
				authUser: {},
				userData: {},
				pipedrive: {},
			})
		} finally {
			setAuthLoading(false)
		}
	}, [supabase])

	useEffect(() => {
		fetchAuthUserFromSupabase()

		const { data: authListener } = supabase.auth.onAuthStateChange(
			async (event, session) => {
				if (event === 'SIGNED_IN' && session?.user) {
					setUser((prevUser) => ({
						...prevUser,
						authUser: session.user,
					}))
				} else if (event === 'SIGNED_OUT') {
					setUser({ authUser: {}, userData: {}, pipedrive: {} })
				}
			},
		)

		return () => authListener?.subscription?.unsubscribe?.()
	}, [refreshAuth, fetchAuthUserFromSupabase, supabase])

	const getUserFromPipedrive = useCallback(async () => {
		const personId = user?.userData?.pipedrivePersonId
		if (!personId) return

		setIsFetchingFromPipedrive(true)
		try {
			const parsedPersonId =
				typeof personId === 'string' ? JSON.parse(personId) : personId

			// Run both API calls in parallel
			const [pipedrive, personDeals] = await Promise.all([
				findPersonById(parsedPersonId),
				fetchPersonDeals({ personId: parsedPersonId }),
			])

			setUser((prevUser) => {
				if (!prevUser || prevUser.pipedrive !== pipedrive) {
					return { ...prevUser, pipedrive }
				}
				return prevUser // Avoid unnecessary re-renders
			})

			// setUserDealsFromPipedrive([{error: "No deals found for this person"}])

			// Set a far future default date (disabled for now)
			const ENABLE_RENEWALS_DATE = new Date('2020-12-31') // Change this when you want to enable
			const currentDate = new Date()

			if (personDeals === null) {
				setUserDealsFromPipedrive([{ error: 'No deals found for this person' }])
			} else if (personDeals?.length > 0) {
				const filteredDeals = personDeals.filter((deal) => {
					// Filter out register interest deals
					if (deal.stage_id === 33) {
						return false
					}
					// If the current date is past enable date, show all deals (don't filter)
					if (currentDate > ENABLE_RENEWALS_DATE) {
						return true
					}
					// Otherwise, filter out pipeline_id = 3 deals
					return (
						deal.pipeline_id?.toString() !==
						process.env.NEXT_PUBLIC_CRM_PIPELINE_ID_RENEWALS
					)
				})

				if (filteredDeals.length === 0) {
					setUserDealsFromPipedrive([
						{ error: 'No deals found for this person' },
					])
				} else {
					setUserDealsFromPipedrive(filteredDeals)
				}
			} else {
				setUserDealsFromPipedrive([{ error: 'No deals found for this person' }])
			}
		} catch (err) {
			console.error('Error fetching user from Pipedrive:', err)
		} finally {
			setIsFetchingFromPipedrive(false)
		}
	}, [user?.userData?.pipedrivePersonId])

	const handleLogout = useCallback(async () => {
		const { error } = await supabase.auth.signOut()
		if (error) {
			throw error
		}
		setUser({
			authUser: {},
			userData: {},
			pipedrive: {},
		})
		setUserDealsFromPipedrive([])
	}, [supabase])

	// Memoize Context Value to avoid unnecessary re-renders
	const authContextValue = useMemo(
		() => ({
			user,
			setUser,
			authLoading,
			refreshAuth,
			handleLogout,
			setRefreshAuth,
			getUserFromPipedrive,
			userDealsFromPipedrive,
			isFetchingFromPipedrive,
		}),
		[
			user,
			authLoading,
			refreshAuth,
			userDealsFromPipedrive,
			isFetchingFromPipedrive,
			handleLogout,
			getUserFromPipedrive,
		],
	)

	return (
		<AuthContext.Provider value={authContextValue}>
			{children}
		</AuthContext.Provider>
	)
}

// Custom Hook
export const useAuth = () => useContext(AuthContext)
