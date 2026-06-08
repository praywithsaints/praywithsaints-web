import ComingSoon from "@/components/ComingSoon";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/notes");

export default function Page() {
  return <ComingSoon title="Notes" />;
}
