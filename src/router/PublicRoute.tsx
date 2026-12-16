import type { PropsWithChildren } from "react";
import { useAuth } from "../auth/context/useAuth";
import { Navigate } from "react-router-dom";

export const PublicRoute = ({ children }: PropsWithChildren) => {
  const { logged } = useAuth();

  return !logged ? children : <Navigate to="/marvel" />;
};
