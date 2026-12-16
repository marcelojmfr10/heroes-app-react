import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const onLogin = () => {
    const lastPath = localStorage.getItem("lastPath") || "/";
    // console.log(localStorage.getItem('lastPath'));

    login("Marcelo Fuentes");

    setTimeout(() => {
      navigate(lastPath, {
        replace: true,
      });
    }, 100);
  };
  return (
    <div className="container mt-5">
      <h1>Login</h1>
      <hr />

      <button className="btn btn-primary" onClick={onLogin}>
        Login
      </button>
    </div>
  );
};
