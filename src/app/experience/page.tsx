import type { Metadata } from "next";
import { profileData } from "@/data/profile";
import { ExperienceArchiveClient } from "@/components/experience/ExperienceArchiveClient";

export const metadata: Metadata = {
  title: `Arsip Pengalaman — ${profileData.fullName}`,
  description: `Rekam jejak pengalaman teknis, pengembangan perangkat lunak, dan organisasi ${profileData.fullName}.`,
};

export default function ExperiencePage() {
  return <ExperienceArchiveClient />;
}
