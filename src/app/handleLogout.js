'use server'

import { createClient } from "../../utils/supabase/server"

const handleLogout = async () => {
  const supabase = await createClient()

  const data = await supabase.auth.signOut()
  console.log('handleLogout data: ', data)

  if (data.error) {
    return { error: data.error.message } // Return a plain object with the error message
  }

  return { success: true } // Return a success object if no error
}

export default handleLogout