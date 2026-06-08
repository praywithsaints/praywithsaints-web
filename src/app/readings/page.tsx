import ReadingsClient from "@/components/ReadingsClient";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/readings");

export default function Page() {
  return <ReadingsClient />;
}
