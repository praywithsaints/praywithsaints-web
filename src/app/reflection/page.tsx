import ReflectionClient from "@/components/ReflectionClient";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/reflection");

export default function Page() {
  return <ReflectionClient />;
}
