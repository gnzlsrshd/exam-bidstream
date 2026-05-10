export interface User {
  id?: number;
  email: string;
  balance: number;
}

export interface AuthLoginForm {
  email: User["email"];
  password: string;
}
