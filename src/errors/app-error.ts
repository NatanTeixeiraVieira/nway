export type AppErrorFieldError = {
  field: string;
  codes: string[];
  source: 'domain' | 'validation';
};

export class AppError extends Error {
  readonly codes: string[];
  readonly fieldErrors: AppErrorFieldError[];

  constructor(
    readonly statusCode: number,
    readonly error: string,
    message: string | string[],
    fieldErrors?: AppErrorFieldError[],
  ) {
    super(Array.isArray(message) ? message.join(', ') : message);
    this.codes = Array.isArray(message) ? message : [message];
    this.fieldErrors = fieldErrors ?? [];
  }
}
