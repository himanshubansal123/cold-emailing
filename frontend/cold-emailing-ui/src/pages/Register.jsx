import { useState } from "react";
import { api } from "../api/axios";
import toast from "react-hot-toast";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const register = async () => {
    if (!email || !password) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/register", {
        email,
        password
      });

      toast.success("Registration successful. Please login.");
      window.location.href = "/login";
    } catch (err) {
      toast.error(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-lg font-semibold mb-4">Register</h2>

        <input
          placeholder="Email"
          className="border w-full mb-3 p-2"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full mb-4 p-2"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button
          onClick={register}
          disabled={loading}
          className="bg-indigo-600 text-white w-full py-2 rounded"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-indigo-600">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
