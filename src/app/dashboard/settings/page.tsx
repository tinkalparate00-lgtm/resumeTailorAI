import type { Metadata } from "next";
import { getProfileAction } from "@/actions/profile";
import { ProfileForm } from "@/components/dashboard/profile-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Settings — ResumeTailor AI",
  description: "Manage your account profile and preferences.",
};

export default async function SettingsPage() {
  const profile = await getProfileAction();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-500">Manage your account and preferences.</p>
      </div>

      {profile ? (
        <ProfileForm profile={profile} />
      ) : (
        <Card>
          <CardContent className="py-8 text-center text-gray-500">
            Unable to load profile.
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500">
            To delete your account, please contact support.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
