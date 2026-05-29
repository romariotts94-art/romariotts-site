import { NextResponse } from "next/server";
import { appendAssistantMessage, getSessionSnapshotForStudio } from "@/lib/chat-store";
import { isStudioAuthorized } from "@/lib/studio-auth";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ sessionId: string }>;
};

function sanitize(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function GET(_: Request, context: RouteContext) {
  if (!(await isStudioAuthorized())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { sessionId } = await context.params;
  const snapshot = await getSessionSnapshotForStudio(sessionId);

  if (!snapshot) {
    return NextResponse.json({ error: "Chat session not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, session: snapshot });
}

export async function POST(request: Request, context: RouteContext) {
  if (!(await isStudioAuthorized())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { sessionId } = await context.params;

  try {
    const body = await request.json();
    const reply = sanitize(body.reply);

    if (reply.length < 2) {
      return NextResponse.json({ error: "Введите ответ для клиента." }, { status: 400 });
    }

    const session = await appendAssistantMessage(sessionId, reply, "studio");

    return NextResponse.json({
      ok: true,
      session: {
        sessionId: session.sessionId,
        updatedAt: session.updatedAt,
        messages: session.messages,
        visitor: session.visitor,
        unreadForStudio: session.unreadForStudio,
        unreadForVisitor: session.unreadForVisitor
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Не удалось отправить ответ клиенту." },
      { status: 500 }
    );
  }
}
