import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    login(email, password);
    navigate("/dashboard");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-black">

      <div className="w-96 p-8 rounded-2xl bg-white/5 border border-white/10">

        <h1 className="text-2xl mb-6">Login Arvianix</h1>

        <input
          className="w-full p-3 mb-3 bg-white/5 border border-white/10 rounded-lg"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-3 mb-6 bg-white/5 border border-white/10 rounded-lg"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-[#C6A15B] text-black py-3 rounded-xl font-semibold"
        >
          Entrar
        </button>

      </div>

    </div>
  );
}