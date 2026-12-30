import { existsSync } from "node:fs";
import { join } from "node:path";
import { ExecutiveLanding } from "@/components/ExecutiveLanding";

export default function HomePage() {
  const hasProfilePhoto = existsSync(
    join(process.cwd(), "public", "images", "profile.jpg")
  );

  return <ExecutiveLanding hasProfilePhoto={hasProfilePhoto} />;
}
