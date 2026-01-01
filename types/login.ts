export type TAuthState = {
  user: {
    email: string;
  } | null;
  isAppLoading: boolean;

  isLoginLoading: boolean;
  loginSuccess: any;
  loginError: any;
};

export type TFormLogin = {
  email: string;
  password: string;
};
