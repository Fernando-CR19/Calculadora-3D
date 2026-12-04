import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDefaultResponse } from '../models/error-default-model';

export function extractHttpErrorMessage(
  error: unknown,
  fallbackMessage = 'Ocorreu um erro inesperado. Tente novamente.',
): string {
  if (!(error instanceof HttpErrorResponse)) {
    return fallbackMessage;
  }

  if (error.status === 0 || error.error instanceof Error) {
    return 'Não foi possível estabelecer uma conexão com o servidor. Tente novamente mais tarde.';
  }

  const apiError = error.error as ErrorDefaultResponse | undefined;
  return apiError?.message || fallbackMessage;
}
