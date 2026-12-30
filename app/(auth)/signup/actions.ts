'use server';

import { auth } from '@/lib/auth/server';
import { api } from '@/lib/services/api';
import { neonLogin } from '../login/actions';

export async function neonSignUp(
  _prevState: { error: string } | null,
  input: {
    email: string;
    phoneCountry: string;
    phone: string;
    fullName: string;
    passportNumber: string;
    nationalId: string;
    password: string;
    consent: true;
  }
) {

  const { error } = await auth.signUp.email({
    email: input.email,
    name: input.fullName,
    password: input.password,
  });

  if (error) {
    return { error: error.message || 'Failed to create account' };
  }

  const onboarding_url = `${process.env.API_BASE_URL}/api/v1/auth/onboarding`
  const onboarding_data = {
    displayName: input.fullName,
    phoneCountry: input.phoneCountry,
    phoneNumber: input.phone,
    passportNumber: input.passportNumber,
    nationalId: input.nationalId,
    consent: input.consent,
  };

  console.log("ONBOARDING URL =>", onboarding_url);

  const session = await auth.getSession();
  const accessToken = session.data?.session.token
  console.log("SESSION =>", session)
  console.log("ACCESS_TOKEN =>", accessToken);

  const response = await fetch(onboarding_url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${session}`
    },
    body: JSON.stringify(onboarding_data),
  });

  console.log(response);
}

