'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { StepsList } from '../_constants/steps';
import { SetRegisterEstablishmentFormSteps } from '../_services/register-establishment-steps';
import { RegisterEstablishmentFormSteps } from '../_types/register-establishment';

const cookieName = 'register-stablishment';

export const getStepsData =
  async (): Promise<RegisterEstablishmentFormSteps | null> => {
    const cookiesStore = await cookies();
    const data: string | undefined = cookiesStore.get(cookieName)?.value;
    if (!data) return null;
    const parsedData: RegisterEstablishmentFormSteps = JSON.parse(data);
    return parsedData;
  };

export const setStepsData = async (
  data: SetRegisterEstablishmentFormSteps,
): Promise<void> => {
  const [cookieStore, formData] = await Promise.all([
    cookies(),
    getStepsData(),
  ]);

  cookieStore.set(cookieName, JSON.stringify({ ...formData, ...data }), {
    maxAge: 60 * 30, // 30 minutes
    httpOnly: true,
  });
};

export const resetFormDataCookies = async () => {
  const cookiesStore = await cookies();
  cookiesStore.delete(cookieName);
};

export const restartRegistration = async () => {
  const cookiesStore = await cookies();
  cookiesStore.delete(cookieName);
  redirect(StepsList[0].path);
};
