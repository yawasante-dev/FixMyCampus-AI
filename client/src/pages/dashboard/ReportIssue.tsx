import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Upload, X, ArrowRight } from "lucide-react";
import { DashboardLayout } from "../../components/DashboardLayout";
import { Button, FormField, StatusMessage } from "../../components/ui";
import { useAuth } from "../../context/authContextValue";
import { supabase } from "../../lib/supabase";

const CATEGORIES = [
  "Electrical",
  "Plumbing",
  "Internet & Wi-Fi",
  "Sanitation",
  "Safety",
  "Infrastructure",
  "Other",
] as const;

const PRIORITIES = ["Low", "Medium", "High", "Critical"] as const;

function ReportIssue() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>("Electrical");
  const [location, setLocation] = useState("");
  const [priority, setPriority] = useState<string>("Medium");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      return;
    }

    setError("");
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;

    setError("");

    if (!title.trim() || !location.trim() || !description.trim()) {
      setError("Please fill in the title, location, and description.");
      return;
    }

    setIsSubmitting(true);
    let imageUrl: string | null = null;

    if (imageFile) {
      const ext = imageFile.name.split(".").pop() || "jpg";
      const filePath = `${user.id}/${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("issue-images")
        .upload(filePath, imageFile);

      if (uploadError) {
        setIsSubmitting(false);
        setError(`Photo upload failed: ${uploadError.message}`);
        return;
      }

      const { data: publicData } = supabase.storage
        .from("issue-images")
        .getPublicUrl(filePath);

      imageUrl = publicData.publicUrl;
    }

    const { error: insertError } = await supabase.from("issues").insert({
      user_id: user.id,
      title: title.trim(),
      category,
      location: location.trim(),
      priority,
      description: description.trim(),
      image_url: imageUrl,
    });

    setIsSubmitting(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    toast.success("Issue reported successfully");
    navigate("/dashboard/reports");
  };

  return (
    <DashboardLayout title="Report an Issue">
      <div className="w-full">
        <h2 className="font-serif text-3xl font-normal tracking-tight text-ink">
          Report a campus issue
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Provide clear details and location so the right maintenance unit can
          respond.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-ui border border-line bg-cream-card p-6 sm:p-8"
        >
          <FormField
            id="issue-title"
            label="Issue title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Broken streetlight near main walkway"
            required
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="issue-category"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Category
              </label>
              <select
                id="issue-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-ui border border-line bg-cream px-3.5 py-2.5 text-sm text-ink transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="issue-priority"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Urgency
              </label>
              <select
                id="issue-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-ui border border-line bg-cream px-3.5 py-2.5 text-sm text-ink transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <FormField
            id="issue-location"
            label="Campus location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Legon Hall, Block B"
            required
          />

          <div>
            <label
              htmlFor="issue-description"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Description
            </label>
            <textarea
              id="issue-description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what happened and any safety concerns..."
              required
              className="w-full rounded-ui border border-line bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          {/* Photo upload */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink">
              Photo (optional)
            </label>
            {imagePreview ? (
              <div className="relative overflow-hidden rounded-ui border border-line bg-cream">
                <img
                  src={imagePreview}
                  alt="Selected issue preview"
                  className="h-48 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={clearImage}
                  aria-label="Remove photo"
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-ui bg-ink text-cream transition-opacity duration-150 hover:opacity-85"
                >
                  <X size={14} strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <label
                htmlFor="issue-photo"
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-ui border border-dashed border-line bg-cream px-4 py-6 text-center transition-colors duration-150 hover:border-ink"
              >
                <Upload
                  size={18}
                  strokeWidth={1.5}
                  className="text-ink-muted"
                />
                <span className="text-sm text-ink">
                  Click to attach a photo
                </span>
                <span className="text-xs text-ink-subtle">
                  PNG or JPG up to 5 MB
                </span>
                <input
                  id="issue-photo"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            )}
          </div>

          {error && <StatusMessage type="error" message={error} />}

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </Button>
            <Button type="submit" variant="accent" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Report"}
              {!isSubmitting && <ArrowRight size={16} strokeWidth={1.5} />}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default ReportIssue;
