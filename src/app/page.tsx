import { redirect } from "next/navigation";

// The app opens on the Rosary, matching the native app.
export default function Home() {
  redirect("/rosary");
}
