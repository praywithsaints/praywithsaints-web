import RosaryClient from "@/components/RosaryClient";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/rosary");

export default function Page() {
  return <RosaryClient />;
}
