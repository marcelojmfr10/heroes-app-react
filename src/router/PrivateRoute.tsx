import type { PropsWithChildren } from "react";
import { useAuth } from "../auth/context/useAuth";
import { Navigate, useLocation } from "react-router-dom";

export const PrivateRoute = ({ children }: PropsWithChildren) => {
  const { logged } = useAuth();
  const { pathname, search } = useLocation();

  const lastPath = pathname + search;
  localStorage.setItem("lastPath", lastPath);

  return logged ? children : <Navigate to="/login" />;
};
