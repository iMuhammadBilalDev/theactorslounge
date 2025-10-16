'use client'

import { createClient } from '../../../utils/supabase/client'

export const useResetPassword = async (password) => {
  const supabase = await createClient()

  console.log('Starting password reset update process', {
    hasPassword: !!password
  })

  const {data, error} = await supabase.auth.updateUser({password})
  if (data) {
    console.log('Password reset successful:', {
      userId: data.user?.id,
      email: data.user?.email
    })
    return data
  } else {
    console.error('Password reset failed:', {
      error: error.message,
      errorCode: error.status
    })
    throw new Error(error)
  }
}