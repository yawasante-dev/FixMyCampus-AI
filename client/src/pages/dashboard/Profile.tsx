import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { LogOut } from "lucide-react";
import { DashboardLayout } from "../../components/DashboardLayout";
import { Button, FormField, StatusMessage } from "../../components/ui";
import { useAuth } from "../../context/authContextValue";
import { supabase } from "../../lib/supabase";

function Profile() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const initialName =
    profile?.full_name ||
    (user?.user_metadata?.full_name as string | undefined) ||
    "";
  const initialInstitution =
    profile?.institution ||
    (user?.user_metadata?.institution as string | undefined) ||
    "";

  const [fullName, setFullName] = useState(initialName);
  const [institution, setInstitution] = useState(initialInstitution);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;

    setError("");
    setSuccess("");

    if (!fullName.trim() || !institution.trim()) {
      setError("Full name and institution are required.");
      return;
    }

    setSaving(true);

    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        full_name: fullName.trim(),
        institution: institution.trim(),
      })
      .eq("id", user.id);

    setSaving(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    toast.success("Profile updated");
    setSuccess("Your profile details have been saved.");
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out");
    navigate("/login");
  };

  return (
    <DashboardLayout title="Profile">
      <div className="w-full">
        <h2 className="font-serif text-3xl font-normal tracking-tight text-ink">
          Profile
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Manage your account details and campus information.
        </p>

        <form
          onSubmit={handleSave}
          className="mt-8 space-y-5 rounded-ui border border-line bg-cream-card p-6 sm:p-8"
        >
          <FormField
            id="profile-email"
            label="University email"
            type="email"
            value={user?.email ?? ""}
            disabled
            className="opacity-70"
          />

          <FormField
            id="profile-name"
            label="Full name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

          <FormField
            id="profile-institution"
            label="Institution"
            type="text"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            required
          />

          <div className="flex items-center justify-between border-t border-line pt-4 text-xs text-ink-subtle">
            <span>Role: {profile?.role ?? "student"}</span>
            {profile?.created_at && (
              <span>
                Joined{" "}
                {new Date(profile.created_at).toLocaleDateString(undefined, {
                  month: "short",
                  year: "numeric",
                })}
              </span>
            )}
          </div>

          {error && <StatusMessage type="error" message={error} />}
          {success && <StatusMessage type="success" message={success} />}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleSignOut}
              className="text-xs"
            >
              <LogOut size={14} strokeWidth={1.5} />
              Sign out
            </Button>

            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default Profile;
