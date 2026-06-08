import ComingSoon from "@/components/ComingSoon";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/prayer-request");

export default function Page() {
  return <ComingSoon title="Prayer Request" />;
}
