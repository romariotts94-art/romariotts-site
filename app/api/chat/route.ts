import { NextResponse } from "next/server";
import { appendAssistantMessage, appendVisitorMessage, getSession, getSessionSnapshotForVisitor } from "@/lib/chat-store";

export const runtime = "nodejs";

const ACKNOWLEDGEMENT = "Спасибо, ваш вопрос уже в студии. Как только мы будем онлайн, ответ появится прямо здесь.";

function sanitize(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = sanitize(searchParams.get("sessionId"));

  if (!sessionId) {
    return NextResponse.json({ error: "Session ID is required." }, { status: 400 });
  }

  const snapshot = await getSessionSnapshotForVisitor(sessionId);

  if (!snapshot) {
    return NextResponse.json({ ok: true, session: { sessionId, messages: [], visitor: { name: "", telegram: "", phone: "", email: "" }, updatedAt: null } });
  }

  return NextResponse.json({ ok: true, session: snapshot });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const sessionId = sanitize(body.sessionId);
    const name = sanitize(body.name);
    const telegram = sanitize(body.telegram);
    const phone = sanitize(body.phone);
    const email = sanitize(body.email);
    const directMessage = sanitize(body.message);
    const rawMessages = Array.isArray(body.messages) ? (body.messages as Array<{ role?: string; content?: string }>) : [];

    const lastUserMessage = directMessage || rawMessages
      .map((message) => ({
        role: message?.role === "assistant" ? "assistant" : "user",
        content: sanitize(message?.content)
      }))
      .filter((message) => message.content.length > 0 && message.role === "user")
      .at(-1)?.content || "";

    if (!sessionId) {
      return NextResponse.json({ error: "Не удалось определить сессию чата." }, { status: 400 });
    }

    if (lastUserMessage.length < 2) {
      return NextResponse.json({ error: "Напиши сообщение, и мы отправим его в студию." }, { status: 400 });
    }

    const before = await getSession(sessionId);
    await appendVisitorMessage(sessionId, { name, telegram, phone, email }, lastUserMessage);

    let session = await getSession(sessionId);
    if (!session) {
      return NextResponse.json({ error: "Не удалось сохранить сообщение." }, { status: 500 });
    }

    const hasSystemAck = session.messages.some((message) => message.source === "system");
    if (!before && !hasSystemAck) {
      session = await appendAssistantMessage(sessionId, ACKNOWLEDGEMENT, "system");
    }

    return NextResponse.json({
      ok: true,
      message: ACKNOWLEDGEMENT,
      session: {
        sessionId: session.sessionId,
        updatedAt: session.updatedAt,
        messages: session.messages,
        visitor: session.visitor
      }
    });
  } catch (error) {
    console.error("[chat route]", error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "Не удалось обработать сообщение чата." }, { status: 500 });
  }
}
