import { useReducer, type PropsWithChildren } from "react";
import { AuthContext } from "./AuthContext";
import { authReducer } from "./authReducer";
import type { AuthAction, AuthState, User } from "../types/auth";
import { types } from "../types/types";

// const initialState = {
//     logged: false
// }

const init = (): AuthState => {
  const user: User | null = JSON.parse(localStorage.getItem("user") ?? "null");

  return {
    logged: !!user,
    user: user,
  };
};

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [authState, dispatch] = useReducer(authReducer, undefined, init);

  const login = (name = "") => {
    const user: User = {
      id: "abc",
      name,
    };
    const action: AuthAction = {
      type: types.login,
      payload: user,
    };

    localStorage.setItem("user", JSON.stringify(user));

    dispatch(action);
  };

  const logout = () => {
    localStorage.removeItem("user");
    const action: AuthAction = {
      type: types.logout,
    };
    dispatch(action);
  };

  return (
    <AuthContext.Provider
      value={{ ...authState, login: login, logout: logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
