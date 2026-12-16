import {
  authReducer,
  types,
  type AuthAction,
  type AuthState,
} from "../../../src/auth";

describe("Pruebas en authReducer", () => {
  test("Debe de retornar el estado por defecto", () => {
    const state = authReducer(
      {
        logged: false,
      },
      {} as AuthAction,
    );

    expect(state).toEqual({
      logged: false,
    });
  });

  test("(login) Debe de llamar el login y establecer el usuario", () => {
    const action: AuthAction = {
      type: types.login,
      payload: {
        name: "Marcelo",
        id: "123",
      },
    };

    const state = authReducer({ logged: false }, action);
    expect(state).toEqual({
      logged: true,
      user: action.payload,
    });
  });

  test("(logout) Debe de borrar el name del usuario y logged en false", () => {
    const state: AuthState = {
      logged: true,
      user: {
        id: "123",
        name: "Marcelo",
      },
    };

    const action: AuthAction = {
      type: types.logout,
    };

    const newState = authReducer(state, action);

    expect(newState).toEqual({ logged: false });
  });
});
