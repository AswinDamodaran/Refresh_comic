export interface User {
  id: number;
  email: string;
  is_admin: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  user: {
    email: string;
    is_admin: boolean;
  };
}
