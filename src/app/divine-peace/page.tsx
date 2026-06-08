import DevotionView from "@/components/DevotionView";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/divine-peace");

export default function Page() {
  return <DevotionView contentKey="divinePeace" />;
}
