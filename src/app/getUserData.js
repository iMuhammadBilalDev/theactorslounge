'use server'

import { createClient } from '../../utils/supabase/server'

const getUserData = async () => {
	const supabase = await createClient()

	const { data, error } = await supabase.auth.getUser()

	if (data?.user) {
		return {user: data?.user}
	} else if (data?.user == null) {
		return {user: null }
	} else if (error) {
		return {error: error}
	}
}

export default getUserData
