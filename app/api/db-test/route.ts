import { db } from "@/lib/db"

export async function GET() {
  // Connectivity check only: this route is public, so it returns no data.
  await db.user.count()

  return Response.json({ connected: true })
}