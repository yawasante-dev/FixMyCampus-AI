import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { AuthLayout } from "../components/AuthLayout";
import { Button, FormField, StatusMessage } from "../components/ui";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!isSupabaseConfigured) {
      setError(
        "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to client/.env."
      );
      return;
    }

    setIsLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setIsLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    toast.success("Welcome back!");
    navigate("/dashboard");
  };

  const handleForgotPassword = async () => {
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Enter your email address above first to reset your password.");
      return;
    }

    if (!isSupabaseConfigured) {
      setError("Supabase is not configured yet.");
      return;
    }

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      { redirectTo: `${window.location.origin}/login` }
    );

    if (resetError) {
      setError(resetError.message);
      return;
    }

    setSuccess("Password reset link sent. Check your email inbox.");
  };

  return (
    <AuthLayout
      heading="Sign in"
      subheading="Enter your university credentials to access your reports."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField
          id="login-email"
          label="Email address"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@university.edu"
          required
        />

        <div>
          <FormField
            id="login-password"
            label="Password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            minLength={8}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-ink-subtle transition-colors duration-150 hover:text-ink"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={16} strokeWidth={1.5} />
                ) : (
                  <Eye size={16} strokeWidth={1.5} />
                )}
              </button>
            }
          />
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-xs font-medium text-ink-muted underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
            >
              Forgot password?
            </button>
          </div>
        </div>

        {error && <StatusMessage type="error" message={error} />}
        {success && <StatusMessage type="success" message={success} />}

        <div className="pt-2">
          <Button type="submit" variant="primary" fullWidth disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign in"}
            {!isLoading && <ArrowRight size={16} strokeWidth={1.5} />}
          </Button>
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-medium text-ink underline decoration-accent underline-offset-4 transition-colors duration-150 hover:text-accent"
        >
          Create account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
