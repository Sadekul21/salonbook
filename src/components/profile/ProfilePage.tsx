import { serverFetch } from "@/lib/server-api";
import ProfileForm from "./ProfileForm";

export default async function ProfilePage() {
  let profile = null;

  try {
    const res = await serverFetch("/users/me");
    if (res.ok) profile = await res.json();
  } catch {
    profile = null;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-heading">My profile</h1>
        <p className="mt-1 text-body">Update your name, phone number and profile photo.</p>
      </div>

      {profile ? (
        <ProfileForm profile={profile} />
      ) : (
        <p className="rounded-xl border border-error bg-error-soft p-5 text-error">
          We couldn&apos;t load your profile. Please refresh the page.
        </p>
      )}
    </div>
  );
}
