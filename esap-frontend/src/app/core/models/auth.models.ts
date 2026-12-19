export interface User {
  id: number;
  login: string;
  firstName: string;
  lastName: string;
  patronymic?: string;
  roles: string[];
  gender?: number;
}

export interface AuthInfo {
  jwt: string;
  roles: string;
  login?: string;
}

export interface InfoLogin {
  login: string;
  password: string;
}

export interface TokenPayload {
  token: string;
  login: string;
  roles: string[];
}
