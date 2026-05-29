import { NextResponse } from "next/server";
import { createInboxCookieValue, hasInboxPasswordConfigured, STUDIO_AUTH_COOKIE, verifyInboxPassword } from "@/lib/studio-auth";

export async function POST(request: Request) {
  try {
    if (!hasInboxPasswordConfigured()) {
      return NextResponse.json(
        { error: "На сервере не задан STUDIO_INBOX_PASSWORD. Добавьте его в .env.local." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const password = typeof body?.password === "string" ? body.password : "";

    if (!verifyInboxPassword(password)) {
      return NextResponse.json({ error: "Неверный пароль для inbox." }, { status: 401 });
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set(STUDIO_AUTH_COOKIE, createInboxCookieValue(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Не удалось выполнить вход в inbox." }, { status: 500 });
  }
}
