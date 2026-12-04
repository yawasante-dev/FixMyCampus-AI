import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowRight } from "lucide-react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { AuthLayout } from "../components/AuthLayout";
import { Button, FormField, StatusMessage } from "../components/ui";

function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [institution, setInstitution] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Validate full name
    if (fullName.trim().split(/\s+/).length < 2) {
      setError("Please enter your full name (at least two names).");
      return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate institution
    if (!institution.trim()) {
      setError("Please enter your institution.");
      return;
    }

    // Validate password
    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    // Confirm password
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!isSupabaseConfigured) {
      setError(
        "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to client/.env."
      );
      return;
    }

    setIsLoading(true);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
          institution: institution.trim(),
        },
      },
    });

    setIsLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (data.session) {
      toast.success("Account created!");
      navigate("/dashboard");
    } else {
      setSuccess(
        "Account created! Please check your email to confirm your account before signing in."
      );
    }
  };

  return (
    <AuthLayout
      heading="Create account"
      subheading="Register with your campus details to submit and track issues."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField
          id="register-name"
          label="Full name"
          type="text"
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Ama Mensah"
          required
        />

        <FormField
          id="register-email"
          label="University email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@ug.edu.gh"
          required
        />

        <FormField
          id="register-institution"
          label="Institution"
          type="text"
          autoComplete="organization"
          value={institution}
          onChange={(e) => setInstitution(e.target.value)}
          placeholder="University of Ghana"
          required
        />

        <FormField
          id="register-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a password"
          helperText="Must contain at least 8 characters."
          required
          minLength={8}
        />

        <FormField
          id="register-confirm-password"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm your password"
          required
        />

        {error && <StatusMessage type="error" message={error} />}
        {success && <StatusMessage type="success" message={success} />}

        <div className="pt-2">
          <Button type="submit" variant="primary" fullWidth disabled={isLoading}>
            {isLoading ? "Creating account..." : "Create account"}
            {!isLoading && <ArrowRight size={16} strokeWidth={1.5} />}
          </Button>
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-ink underline decoration-accent underline-offset-4 transition-colors duration-150 hover:text-accent"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
