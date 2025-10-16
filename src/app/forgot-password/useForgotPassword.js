'use client'

import { createClient } from '../../../utils/supabase/client'

export const useForgotPassword = async (email) => {
  const supabase = await createClient()

  console.log('Starting password reset process', {
    email: email,
    redirectUrl: `${process.env.NEXT_PUBLIC_BASEURL}/reset-password`
  })

  const response = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_BASEURL}/reset-password`,
  })
  
  if (response.error) {
    console.error('Password reset failed:', {
      error: response.error.message,
      email: email
    })
  } else {
    console.log('Password reset email sent successfully:', {
      email: email
    })
  }
  
  return response
}