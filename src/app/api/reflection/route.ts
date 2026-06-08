import { fetchReflection } from "@/lib/daily";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await fetchReflection();
    return Response.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Could not load the reflection.";
    return Response.json({ error: message }, { status: 502 });
  }
}
