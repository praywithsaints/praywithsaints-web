import SettingsClient from "@/components/SettingsClient";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/settings");

export default function Page() {
  return <SettingsClient />;
}
