import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import Login from "../components/Login";

const LoginPage: React.FC = () => {
  const { login, register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleLogin = async (username: string, password: string) => {
    try {
      setLoading(true);
      setError("");
      await login(username, password);
    } catch (err: any) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (username: string, password: string) => {
    try {
      setLoading(true);
      setError("");
      await register(username, password);
    } catch (err: any) {
      setError(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Login
      onLogin={handleLogin}
      onRegister={handleRegister}
      loading={loading}
      error={error}
    />
  );
};

export default LoginPage;
