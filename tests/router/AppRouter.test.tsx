import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthContext, type AuthContextValue } from "../../src/auth";
import { AppRouter } from "../../src/router/AppRouter";

describe("Pruebas en AppRouter", () => {
  test("Debe de mostrar el login si no está autenticado", () => {
    const contextValue: AuthContextValue = {
      logged: false,
      login: jest.fn(),
      logout: jest.fn(),
    };

    render(
      <MemoryRouter initialEntries={["/marvel"]}>
        <AuthContext.Provider value={contextValue}>
          <AppRouter />
        </AuthContext.Provider>
      </MemoryRouter>,
    );

    expect(screen.getAllByText("Login").length).toBe(2);
  });

  test("Debe de mostrar el componente de marvel si está autenticado", () => {
    const contextValue: AuthContextValue = {
      logged: true,
      user: {
        id: "abc",
        name: "Jonatan",
      },
      login: jest.fn(),
      logout: jest.fn(),
    };

    render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthContext.Provider value={contextValue}>
          <AppRouter />
        </AuthContext.Provider>
      </MemoryRouter>,
    );

    expect(screen.getAllByText("Marvel").length).toBeGreaterThanOrEqual(1);
  });
});
