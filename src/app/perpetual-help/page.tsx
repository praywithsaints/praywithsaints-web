import DevotionView from "@/components/DevotionView";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/perpetual-help");

export default function Page() {
  return <DevotionView contentKey="perpetualHelp" />;
}
