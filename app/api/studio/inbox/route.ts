import { NextResponse } from "next/server";
import { listSessions } from "@/lib/chat-store";
import { isStudioAuthorized } from "@/lib/studio-auth";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isStudioAuthorized())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sessions = await listSessions();
  return NextResponse.json({
    ok: true,
    sessions: sessions.map((session) => ({
      sessionId: session.sessionId,
      visitor: session.visitor,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      unreadForStudio: session.unreadForStudio,
      unreadForVisitor: session.unreadForVisitor,
      lastMessagePreview: session.lastMessagePreview
    }))
  });
}
