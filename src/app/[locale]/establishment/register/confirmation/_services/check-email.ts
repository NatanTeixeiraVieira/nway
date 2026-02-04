import { AppError } from '@/errors/app-error';
import { api } from '@/services/api';
import {
  getStepsData,
  resetFormDataCookies,
} from '../../_actions/steps-action';
import { CheckEmailRequest } from '../_types/check-email';

export const checkEmailService = {
  checkEmail: async ({ checkEmailCode }: CheckEmailRequest): Promise<void> => {
    const data = await getStepsData();

    if (!data?.login) {
      throw new AppError(500, 'NotFoundError', '');
    }

    const { email } = data.login;

    await api.post('/v1/collaborator/check-email', { checkEmailCode, email });

    await resetFormDataCookies();
  },
};
