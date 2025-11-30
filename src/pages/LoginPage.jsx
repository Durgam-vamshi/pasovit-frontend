import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    await login(form.email, form.password);
    navigate("/");
  };

  return (
    <div className="flex justify-center pt-10">
      <form onSubmit={submit} className="bg-white shadow rounded p-6 w-80">
        <h1 className="text-lg font-bold mb-4">Login</h1>

        <input
          className="w-full border p-2 rounded mb-3 text-sm"
          placeholder="Email"
          type="email"
          required
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="w-full border p-2 rounded mb-3 text-sm"
          placeholder="Password"
          type="password"
          required
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="bg-blue-600 text-white w-full py-2 rounded text-sm">
          Login
        </button>

        <p className="text-xs mt-3 text-center">
          New user?{" "}
          <Link to="/register" className="text-blue-600">
            Create account
          </Link>
        </p>
      </form>
    </div>
  );
}
