export type UserProps = {
  firstname: string;
  lastname?: string;
  fullname?: string;
  email: string;
};

export type AuthStateProps = {
  user: UserProps | null;
  token: string | null;
  isAuthenticated: boolean;
}

export type TSignupRequest = {
  firstname: string;
  lastname?: string;
  email: string;
  password: string;
};

export type TSigninRequest = {
  email: string;
  password: string;
};

export type TSigninResponse = {
  user: UserProps;
  token: string;
};

export type TVerifyOTPRequest = {
  otp: string;
  email: string;
};

export type TResendOTPRequest = {
  email: string;
};

export type TChangePassProps = {
  currentPassword: string;
  newPassword: string;
  confirmPassword?: string;
};