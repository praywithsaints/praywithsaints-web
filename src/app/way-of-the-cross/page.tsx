import DevotionView from "@/components/DevotionView";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/way-of-the-cross");

export default function Page() {
  return <DevotionView contentKey="wayOfTheCross" />;
}
