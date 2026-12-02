"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ImageUp } from "lucide-react";
import toast from "react-hot-toast";
import { authFetch } from "@/lib/api";
import { uploadImage } from "@/lib/upload";
import { CATEGORIES } from "@/lib/categories";
import type { Service } from "@/types/service";

export default function ServiceForm({ service }: { service?: Service }) {
  const router = useRouter();
  const isEdit = Boolean(service);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(service?.image || "");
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const price = Number(formData.get("price"));
    const duration = Number(formData.get("duration"));

    if (!isEdit && !file) {
      toast.error("Please upload a service image");
      return;
    }
    if (price <= 0 || duration <= 0) {
      toast.error("Price and duration must be positive numbers");
      return;
    }

    setSaving(true);
    let image = "";

    if (file) {
      try {
        image = await uploadImage(file);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Image upload failed");
        setSaving(false);
        return;
      }
    }

    const body = {
      serviceName: String(formData.get("serviceName")).trim(),
      category: formData.get("category"),
      description: String(formData.get("description")).trim(),
      price,
      duration,
      status: formData.get("status"),
      ...(image && { image }),
    };

    const res = await authFetch(isEdit ? `/admin/services/${service?._id}` : "/admin/services", {
      method: isEdit ? "PUT" : "POST",
      body: JSON.stringify(body),
    });
    const data = await res.json();
    setSaving(false);

    if (!res.ok) {
      toast.error(data.message || "Could not save the service");
      return;
    }

    toast.success(isEdit ? "Service updated" : "Service added");
    router.push("/dashboard/admin/services");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="serviceName" className="text-sm font-semibold text-heading">
            Service name
          </label>
          <input
            id="serviceName"
            name="serviceName"
            defaultValue={service?.serviceName}
            required
            minLength={3}
            maxLength={80}
            placeholder="e.g. Skin Fade"
            className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="category" className="text-sm font-semibold text-heading">
              Category
            </label>
            <select
              id="category"
              name="category"
              defaultValue={service?.category || ""}
              required
              className="h-12 rounded-md border border-input bg-surface px-3 text-[15px]"
            >
              <option value="" disabled>
                Choose a category
              </option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="status" className="text-sm font-semibold text-heading">
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={service?.status || "active"}
              className="h-12 rounded-md border border-input bg-surface px-3 text-[15px]"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="price" className="text-sm font-semibold text-heading">
              Price (USD)
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              defaultValue={service?.price}
              required
              placeholder="25"
              className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="duration" className="text-sm font-semibold text-heading">
              Estimated duration (minutes)
            </label>
            <input
              id="duration"
              name="duration"
              type="number"
              min="1"
              step="1"
              defaultValue={service?.duration}
              required
              placeholder="45"
              className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="description" className="text-sm font-semibold text-heading">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={5}
            defaultValue={service?.description}
            required
            minLength={10}
            maxLength={1000}
            placeholder="What the customer gets, step by step"
            className="rounded-md border border-input px-3.5 py-3 text-[15px] outline-none focus:border-heading"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-5">
          <span className="text-sm font-semibold text-heading">Service image</span>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-page">
            {preview ? (
              <Image src={preview} alt="Service preview" fill unoptimized className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted">No image yet</div>
            )}
          </div>
          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-line-strong bg-page p-3.5 hover:border-heading">
            <ImageUp size={19} className="shrink-0 text-muted" />
            <span className="min-w-0 text-sm text-body">
              <strong className="block truncate text-heading">
                {file ? file.name : isEdit ? "Replace image" : "Upload image"}
              </strong>
              <span className="text-xs text-muted">JPG or PNG, up to 2 MB</span>
            </span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="h-12 rounded-md bg-royal font-semibold text-inverse hover:bg-royal-hover disabled:opacity-60"
        >
          {saving ? (file ? "Uploading image…" : "Saving…") : isEdit ? "Save changes" : "Add service"}
        </button>
        <Link
          href="/dashboard/admin/services"
          className="h-12 rounded-md border border-line-strong text-center leading-[3rem] font-semibold text-heading hover:border-heading"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
