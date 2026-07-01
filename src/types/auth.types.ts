export interface User {
  id: number;
  username: string;
  nombre: string;
  rol: 'admin' | 'usuario';
  estado: 'activo' | 'inactivo';
}

export interface LoginCredentials {
  usuario: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface AuthResponse {
  token: string;
}