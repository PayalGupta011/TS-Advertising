import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Lock, Mail, Loader2, ArrowLeft } from "lucide-react";
import horizontalLogo from "../assets/ts-logo-horizontal-transparent.png";
import { useAuth } from "../context/AuthContext";

export default function AdminLoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen ts-gradient-hero flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white border border-[#E8E5F8] p-8 sm:p-10 ts-card-shadow">
        <div className="flex flex-col items-center text-center mb-8">
          <img
            src={horizontalLogo}
            alt="TS Advertising official logo"
            className="h-10 w-auto object-contain mb-5"
          />
          <h1 className="text-2xl font-extrabold text-[#1E1B3A]">Admin Portal Sign In</h1>
          <p className="text-sm text-[#4A4668] mt-1">
            Authorized TS Advertising team members only.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1E1B3A] mb-1.5">Admin Email</label>
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white">
              <Mail className="w-4 h-4 text-[#706B8E]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@tsadvertising.in"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1E1B3A] mb-1.5">Password</label>
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] focus-within:border-[#6254E8] focus-within:bg-white">
              <Lock className="w-4 h-4 text-[#706B8E]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl ts-gradient-primary text-white font-semibold text-sm flex items-center justify-center gap-2 ts-glow hover:opacity-95 transition cursor-pointer disabled:opacity-60"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {submitting ? "Signing in..." : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#F0EEFA] text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6254E8] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
