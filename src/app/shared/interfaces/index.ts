interface ErrorDetail {
  property: string;
  message: string;
}

export interface ErrorDefaultResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  errors: ErrorDetail[];
}
