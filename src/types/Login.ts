export type LoginData = {
  login: string;
  password: string;
};

export type LoginResponseData = {
  isSuccess: true;
  data: {
    accessToken: string | null;
    expiresAt: string | null;
  };
  errorMessage: null | string;
  errorCode: null | string | number;
};
