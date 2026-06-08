import ComingSoon from "@/components/ComingSoon";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/favorites");

export default function Page() {
  return <ComingSoon title="Favorites" />;
}
