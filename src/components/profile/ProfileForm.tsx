"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUp } from "lucide-react";
import toast from "react-hot-toast";
import { authFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/upload";
import UserAvatar from "@/components/shared/UserAvatar";
import StatusBadge from "@/components/dashboard/StatusBadge";

type Profile = {
  name: string;
  email: string;
  phone: string;
  image: string | null;
  role: string;
  isBlocked: boolean;
};

export default function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [imageMode, setImageMode] = useState<"upload" | "url">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(profile.image);
  const [imageUrl, setImageUrl] = useState(profile.image || "");
  const [saving, setSaving] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    if (selected.size > 2 * 1024 * 1024) {
      toast.error("Image must be smaller than 2 MB");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleSave = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name")).trim();
    const phone = String(formData.get("phone")).trim();

    setSaving(true);
    let image = imageMode === "url" ? imageUrl.trim() : profile.image || "";

    if (imageMode === "upload" && file) {
      try {
        image = await uploadImage(file);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Image upload failed");
        setSaving(false);
        return;
      }
    }

    const res = await authFetch("/users/me", {
      method: "PATCH",
      body: JSON.stringify({ name, phone, image }),
    });
    const data = await res.json();
    setSaving(false);

    if (!res.ok) {
      toast.error(data.message || "Could not update your profile");
      return;
    }

    toast.success("Profile updated");
    setFile(null);
    setPreview(data.user.image);
    authClient.$store.notify("$sessionSignal");
    router.refresh();
  };

  return (
    <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface p-6 text-center">
        <UserAvatar name={profile.name} image={preview} size={112} />
        <div>
          <p className="font-heading text-lg font-bold text-heading">{profile.name}</p>
          <p className="text-sm text-muted">{profile.email}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <span className="rounded-full bg-page-alt px-2.5 py-1 text-xs font-semibold text-accent-text capitalize">
            {profile.role}
          </span>
          <StatusBadge status={profile.isBlocked ? "blocked" : "active"} />
        </div>
        <p className="text-xs text-muted">Role and account status are managed by the salon.</p>
      </div>

      <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-semibold text-heading">
              Full name
            </label>
            <input
              id="name"
              name="name"
              defaultValue={profile.name}
              required
              minLength={2}
              maxLength={50}
              className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-sm font-semibold text-heading">
              Phone number <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              defaultValue={profile.phone}
              placeholder="+60 12-345 6789"
              className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-semibold text-heading">
            Email
          </label>
          <input
            id="email"
            value={profile.email}
            disabled
            className="h-12 rounded-md border border-line bg-page px-3.5 text-[15px] text-muted"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-heading">Profile image</span>
          <div role="tablist" className="flex w-fit gap-1 rounded-lg bg-page-alt p-1">
            {(["upload", "url"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={imageMode === mode}
                onClick={() => setImageMode(mode)}
                className={`rounded-md px-3.5 py-2 text-sm font-semibold ${
                  imageMode === mode ? "bg-surface text-heading shadow-sm" : "text-muted"
                }`}
              >
                {mode === "upload" ? "Upload image" : "Image URL"}
              </button>
            ))}
          </div>

          {imageMode === "upload" ? (
            <label className="flex cursor-pointer items-center gap-3.5 rounded-lg border border-dashed border-line-strong bg-page p-4 hover:border-heading">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-page-alt">
                <ImageUp size={19} className="text-muted" />
              </span>
              <span className="text-sm text-body">
                <strong className="text-heading">{file ? file.name : "Choose a photo"}</strong>
                <span className="block text-xs text-muted">JPG or PNG, up to 2 MB</span>
              </span>
              <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
            </label>
          ) : (
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => {
                setImageUrl(e.target.value);
                setPreview(e.target.value || null);
              }}
              placeholder="https://..."
              className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading"
            />
          )}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="h-12 self-start rounded-md bg-royal px-6 font-semibold text-inverse hover:bg-royal-hover disabled:opacity-60"
        >
          {saving ? (file ? "Uploading image…" : "Saving…") : "Save changes"}
        </button>
      </div>
    </form>
  );
}
