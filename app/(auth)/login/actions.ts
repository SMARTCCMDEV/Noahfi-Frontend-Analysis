'use server'

import { auth } from '@/lib/auth/server';
import { redirect } from 'next/navigation';

export async function neonLogin(
  _prevState: { error: string } | null,
  input: {
    email: string,
    password?: string,
  }
) {
  const { data, error } = await auth.signIn.email({
    email: input.email,
    password: input.password as string,
  });

  if (error) {
    return { error: error.message };
  }

  console.log("LOGIN ACTION DONE!")
  return {
    user: {
      id: data?.user?.id as string,
      email: data?.user?.email as string,
      name: data?.user?.name as string
    },
  }
}