import { NextResponse } from "next/server";
import { appendAssistantMessage, appendVisitorMessage } from "@/lib/chat-store";
import { sendLeadNotifications } from "@/lib/notifications";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";

function sanitize(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function detailLine(label: string, value: string) {
  return `${label}: ${value || "не указано"}`;
}

function createLeadSessionId() {
  return `lead-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = sanitize(body.name);
    const telegram = sanitize(body.telegram);
    const phone = sanitize(body.phone);
    const email = sanitize(body.email);
    const service = sanitize(body.service);
    const date = sanitize(body.date);
    const city = sanitize(body.city);
    const preferredContact = sanitize(body.preferredContact);
    const message = sanitize(body.message);
    const website = sanitize(body.website);
    const legacyContact = sanitize(body.contact);

    if (website) {
      return NextResponse.json({ ok: true, delivered: false, savedToInbox: false });
    }

    const hasAnyInput = [name, telegram, phone, email, legacyContact, service, date, city, message].some(Boolean);
    if (!hasAnyInput) {
      return NextResponse.json({ error: "Заполните хотя бы одно поле, и заявка отправится." }, { status: 400 });
    }

    const resolvedTelegram = telegram || (legacyContact.startsWith("@") ? legacyContact : "");
    const resolvedEmail = email || (legacyContact.includes("@") ? legacyContact : "");
    const replyTo = resolvedEmail || undefined;

    const sessionId = createLeadSessionId();
    const lines = [
      `Новая заявка с сайта ${siteConfig.name}`,
      detailLine("Имя", name),
      detailLine("Telegram", resolvedTelegram),
      detailLine("Телефон", phone),
      detailLine("Email", resolvedEmail),
      detailLine("Формат съёмки", service),
      detailLine("Дата", date),
      detailLine("Город", city),
      detailLine("Предпочтительный способ связи", preferredContact),
      detailLine("Session ID", sessionId),
      "",
      "Сообщение:",
      message || "не указано"
    ];

    let savedToInbox = false;

    try {
      const inboxMessage = lines.filter((line) => !line.startsWith("Session ID")).join("\n");
      await appendVisitorMessage(sessionId, { name, telegram: resolvedTelegram, phone, email: resolvedEmail }, inboxMessage);
      await appendAssistantMessage(sessionId, "Заявка сохранена во внутренний inbox студии.", "system");
      savedToInbox = true;
    } catch (error) {
      console.error("[contact inbox]", error);
    }

    const htmlMessage = escapeHtml(message || "не указано").replace(/\n/g, "<br />");
    const html = `
      <h2>Новая заявка с сайта ${siteConfig.name}</h2>
      <p><strong>Имя:</strong> ${escapeHtml(name || "не указано")}</p>
      <p><strong>Telegram:</strong> ${escapeHtml(resolvedTelegram || "не указано")}</p>
      <p><strong>Телефон:</strong> ${escapeHtml(phone || "не указано")}</p>
      <p><strong>Email:</strong> ${escapeHtml(resolvedEmail || "не указано")}</p>
      <p><strong>Формат съёмки:</strong> ${escapeHtml(service || "не указан")}</p>
      <p><strong>Дата:</strong> ${escapeHtml(date || "не указана")}</p>
      <p><strong>Город:</strong> ${escapeHtml(city || "не указан")}</p>
      <p><strong>Предпочтительный способ связи:</strong> ${escapeHtml(preferredContact || "не указан")}</p>
      <p><strong>Session ID:</strong> ${escapeHtml(sessionId)}</p>
      <hr />
      <p>${htmlMessage}</p>
    `;

    const notifyResult = await sendLeadNotifications({
      subject: `Новая заявка — ${siteConfig.name}`,
      text: lines.join("\n"),
      html,
      webhookPayload: {
        type: "contact_form",
        sessionId,
        lead: { name, telegram: resolvedTelegram, phone, email: resolvedEmail, service, date, city, preferredContact, message }
      }
    });

    if (!savedToInbox && notifyResult.successCount === 0) {
      return NextResponse.json(
        {
          error: "Заявка не была доставлена ни в один канал. Проверьте APPWRITE, Telegram, Resend или WEBHOOK_URL."
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      savedToInbox,
      delivered: notifyResult.successCount > 0,
      sessionId,
      channels: notifyResult.channels,
      debug: notifyResult.debug,
      message:
        notifyResult.successCount > 0
          ? "Заявка отправлена. Мы получили ваш запрос."
          : "Заявка сохранена во внутренний inbox студии. Проверьте внешние каналы доставки."
    });
  } catch (error) {
    console.error("[contact route]", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Не удалось обработать заявку."
      },
      { status: 500 }
    );
  }
}
