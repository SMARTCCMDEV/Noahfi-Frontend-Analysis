'use server'

import { auth } from "@/lib/auth/server";

export async function neonSendEmailOtp(
  _prevState: { error: string } | null,
  email: string
) {
  const { data, error } = await auth.emailOtp.sendVerificationOtp({
    email: email,
    type: 'email-verification',
  })

  if (error) {
    return { error: error.message || 'Failed to send OTP' };
  }
}

export async function neonVerifyEmailOtp(
  _prevState: { error: string } | null,
  input: {
    email: string,
    code: string
  }
) {
  const { data, error } = await auth.emailOtp.verifyEmail({
    email: input.email,
    otp: input.code,
  })

  if (error) {
    return { error: error.message || 'Failed to verify email' }
  }
}