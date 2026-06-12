"use server";

import { getCurrentUser } from "@/actions/auth";
import { profileSchema } from "@/validators/auth";
import * as profileService from "@/services/database/profiles";
import type { ActionResult, Profile } from "@/types";

export async function getProfileAction(): Promise<Profile | null> {
  const user = await getCurrentUser();
  if (!user) return null;
  return profileService.getProfile(user.id);
}

export async function updateProfileAction(
  formData: FormData
): Promise<ActionResult<Profile>> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "You must be logged in" };
  }

  const parsed = profileSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  try {
    const profile = await profileService.updateProfile(user.id, {
      full_name: parsed.data.fullName,
      email: parsed.data.email,
    });
    return { success: true, data: profile! };
  } catch {
    return { success: false, error: "Failed to update profile" };
  }
}
