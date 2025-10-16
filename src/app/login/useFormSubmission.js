'use client'

import { createClient } from '../../../utils/supabase/client'

export const login = async (formData) => {
  const supabase = await createClient()

  console.log('Starting user login process', {
    email: formData?.email,
    hasPassword: !!formData?.password
  })

  const data = {
    email: formData?.email,
    password: formData?.password,
  }

  try {
    const { data: resData, error } = await supabase.auth.signInWithPassword(data)
    if (error) {
      console.error('Login failed:', {
        error: error.message,
        email: formData?.email,
        errorCode: error.status
      })
      return { error: error.message.includes('Invalid login credentials') ? "Invalid login credentials!" : "Server Error" }
    } else {
      console.log('Login successful:', {
        userId: resData.user?.id,
        email: resData.user?.email,
        sessionId: resData.session?.access_token ? 'present' : 'missing'
      })
      return { data: resData }
    }
  } catch (err) {
    console.error('Login exception:', {
      error: err.message,
      email: formData?.email
    })
    return { error: err.message }
  }
}