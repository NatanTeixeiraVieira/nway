'use client';

import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import { useConfirmationForm } from './confirmation-form';

type ConfirmationFormProps = {
  email: string;
  initialLastCodeSentAt: number;
};

export default function ConfirmationForm({
  email,
  initialLastCodeSentAt,
}: ConfirmationFormProps) {
  const {
    countdown,
    isPending,
    form,
    resendDisabled,
    t,
    handleResendCode,
    handleSubmit,
  } = useConfirmationForm({ initialLastCodeSentAt });

  return (
    <Form form={form} onSubmit={handleSubmit}>
      <div className="text-center mb-6">
        <h2 className="text-lg font-medium text-gray-800 mb-2">{t('title')}</h2>
        <p className="text-gray-500 text-sm">
          {t('subtitle')} {email}
        </p>
      </div>

      <div className="flex justify-center gap-2">
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <InputOTP
                  maxLength={6}
                  {...field}
                  onChange={(value) => field.onChange(value.toUpperCase())}
                >
                  {Array.from({ length: 6 }).map((_, index) => (
                    <InputOTPGroup key={index.toString()}>
                      <InputOTPSlot
                        index={index}
                        className="w-12 h-12 text-center text-lg font-bold border border-gray-300 rounded-lg focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                      />
                    </InputOTPGroup>
                  ))}
                </InputOTP>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="text-center my-4">
        <Button
          type="button"
          variant="link"
          onClick={handleResendCode}
          disabled={resendDisabled}
          className="text-sky-600 text-sm hover:text-sky-700 flex items-center justify-center mx-auto"
        >
          <Icon name="RefreshCw" className="w-4 h-4 mr-1" />
          {resendDisabled
            ? `${t('resendCode')} (${countdown}s)`
            : `${t('resendCode')}`}
        </Button>
      </div>

      <div className="flex justify-center">
        <Button
          type="submit"
          className="w-sm py-6 rounded-lg"
          disabled={isPending}
        >
          {isPending ? t('loadingButton') : t('finishButton')}
        </Button>
      </div>
    </Form>
  );
}
