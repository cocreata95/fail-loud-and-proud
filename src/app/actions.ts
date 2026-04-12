'use server'

import { supabase } from '@/lib/supabase'
import { headers } from 'next/headers'

export async function joinWaitlist(formData: FormData) {
  const email = formData.get('email') as string
  const heads = await headers()
  const country = heads.get('x-vercel-ip-country') || 'unknown'
  
  if (!email) return { error: 'Email is required' }

  // Ensure 'waitlist' is exactly matching your Supabase table name
  const { error } = await supabase
    .from('waitlist')
    .insert([{ 
      email, 
      detected_country: country 
    }])

  if (error) {
    // 23505 is the error code for Unique Violation (e.g. email already exists)
    if (error.code === '23505') {
       return { success: true, message: "ALREADY ON THE LIST." }
    }
    return { error: error.message }
  }

  return { success: true, message: "YOU'RE IN." }
}
