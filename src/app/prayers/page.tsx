import DevotionView from "@/components/DevotionView";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/prayers");

export default function Page() {
  return <DevotionView contentKey="prayers" />;
}
