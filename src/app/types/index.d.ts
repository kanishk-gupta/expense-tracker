export * from './settings';
export * from './transactions';
export * from './table';
export * from './auth';

export type TApiResponse<T> = {
  message: string;
  success?: boolean;
  // resultData?: object;
  resultData?: T;
  statusCode?: number;
  code?: string | undefined;
  error?: unknown | undefined;
  errorMessage?: string | undefined;
  timeStamp?: string;
  stack?: string | undefined;
};

export type TResponseGQL<T> = {
  success?: boolean;
  message: string;
  code?: string;
} & T;

export type TInputGQL<T> = {
  input: T;
};