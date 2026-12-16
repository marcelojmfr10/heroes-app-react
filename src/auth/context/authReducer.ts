import type { AuthAction, AuthState } from "../types/auth";
import { types } from "../types/types";

export const authReducer = (
  state: AuthState = { logged: false },
  action: AuthAction,
): AuthState => {
  switch (action.type) {
    case types.login:
      return {
        ...state,
        logged: true,
        user: action.payload,
      };

    case types.logout:
      return {
        logged: false,
      };

    default:
      return state;
  }
};
