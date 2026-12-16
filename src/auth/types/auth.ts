import { types } from "./types";

export interface User {
  id: string;
  name: string;
}

export interface AuthState {
  logged: boolean;
  user?: User | null;
}

export type AuthAction =
  | { type: typeof types.login; payload: User }
  | { type: typeof types.logout };

export interface AuthContextValue extends AuthState {
  login: (name?: string) => void;
  logout: () => void;
}
