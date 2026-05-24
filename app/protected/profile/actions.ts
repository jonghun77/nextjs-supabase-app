"use server";

import { createClient } from "@/lib/supabase/server";
import { type Profile, type ProfileUpdate } from "@/lib/database.types";
import { redirect } from "next/navigation";

export async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) return null;
  return data;
}

export async function updateProfile(formData: FormData): Promise<void> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const updates: ProfileUpdate = {
    username: (formData.get("username") as string) || null,
    full_name: (formData.get("full_name") as string) || null,
    avatar_url: (formData.get("avatar_url") as string) || null,
    website: (formData.get("website") as string) || null,
    bio: (formData.get("bio") as string) || null,
  };

  await supabase.from("profiles").update(updates).eq("id", user.id);
}
