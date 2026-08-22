import { AppError } from '@/errors/app-error';
import { api } from '@/services/api';
import { getStepsData, setStepsData } from '../../_actions/steps-action';

export const resendCheckEmailService = {
  resend: async (): Promise<void> => {
    const data = await getStepsData();

    if (!data?.login || !data?.confirmation) {
      throw new AppError(500, 'NotFoundError', '');
    }

    const { email } = data.login;

    await api.post('/v1/collaborator/resend-verify-email-code', { email });

    await setStepsData({
      confirmation: { ...data.confirmation, lastCodeSentAt: Date.now() },
    });
  },
};
