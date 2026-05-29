import axios from "axios";


type NotificationPayload = {
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  webhookPayload?: Record<string, unknown>;
};

type ChannelResult = {
  ok: boolean;
  channel: "telegram" | "email" | "webhook";
  error?: string;
  status?: number;
};

const DELIVERY_TIMEOUT_MS = Number(process.env.DELIVERY_TIMEOUT_MS || 20000);

function getRequiredEnv(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

async function requestJson(url: string, init?: RequestInit) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DELIVERY_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...init,
      cache: "no-store",
      signal: controller.signal
    });

    const text = await response.text();
    let body: unknown = null;

    try {
      body = text ? JSON.parse(text) : null;
    } catch {
      body = text || null;
    }

    return { status: response.status, body };
  } finally {
    clearTimeout(timeout);
  }
}

async function sendTelegramMessage(text: string): Promise<ChannelResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return {
      ok: false,
      channel: "telegram",
      error: "TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID не заданы."
    };
  }

  try {
    const res = await axios.post(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        chat_id: chatId,
        text: text
      }
    );

    if (!res.data?.ok) {
      return {
        ok: false,
        channel: "telegram",
        error: res.data?.description || "Ошибка Telegram API"
      };
    }

    return {
      ok: true,
      channel: "telegram",
      status: res.status
    };

  } catch (error: any) {
    return {
      ok: false,
      channel: "telegram",
      error: error?.message || "Ошибка axios"
    };
  }
}

async function sendResendEmail(payload: NotificationPayload): Promise<ChannelResult> {
  const apiKey = getRequiredEnv("RESEND_API_KEY");
  const from = getRequiredEnv("RESEND_FROM_EMAIL");
  const to = getRequiredEnv("CONTACT_TO_EMAIL");

  if (!apiKey || !from || !to) {
    return { ok: false, channel: "email", error: "RESEND_API_KEY, RESEND_FROM_EMAIL или CONTACT_TO_EMAIL не заданы." };
  }

  try {
    const response = await requestJson("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: payload.subject,
        html: payload.html ?? `<pre>${payload.text}</pre>`,
        text: payload.text,
        reply_to: payload.replyTo ? [payload.replyTo] : undefined
      })
    });

    const result = response.body as { message?: string; error?: string } | string | null;
    if (response.status < 200 || response.status >= 300) {
      return {
        ok: false,
        channel: "email",
        status: response.status,
        error: typeof result === "string" ? result : result?.message || result?.error || "Resend API вернул ошибку."
      };
    }

    return { ok: true, channel: "email", status: response.status };
  } catch (error) {
    return {
      ok: false,
      channel: "email",
      error: error instanceof Error ? error.message : "Ошибка сети при отправке email."
    };
  }
}

async function sendWebhook(payload: NotificationPayload): Promise<ChannelResult> {
  const webhookUrl = getRequiredEnv("WEBHOOK_URL");
  if (!webhookUrl) {
    return { ok: false, channel: "webhook", error: "WEBHOOK_URL не задан." };
  }

  try {
    const response = await requestJson(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
        replyTo: payload.replyTo,
        ...payload.webhookPayload
      })
    });

    if (response.status < 200 || response.status >= 300) {
      return {
        ok: false,
        channel: "webhook",
        status: response.status,
        error: typeof response.body === "string" ? response.body : "Webhook вернул ошибку."
      };
    }

    return { ok: true, channel: "webhook", status: response.status };
  } catch (error) {
    return {
      ok: false,
      channel: "webhook",
      error: error instanceof Error ? error.message : "Ошибка сети при отправке webhook."
    };
  }
}

export async function sendLeadNotifications(payload: NotificationPayload) {
  const results = await Promise.all([sendTelegramMessage(payload.text), sendResendEmail(payload), sendWebhook(payload)]);

  const summary = {
    successCount: results.filter((item) => item.ok).length,
    channels: {
      telegram: results.find((item) => item.channel === "telegram")?.ok ?? false,
      email: results.find((item) => item.channel === "email")?.ok ?? false,
      webhook: results.find((item) => item.channel === "webhook")?.ok ?? false
    },
    debug: {
      telegram: results.find((item) => item.channel === "telegram"),
      email: results.find((item) => item.channel === "email"),
      webhook: results.find((item) => item.channel === "webhook")
    }
  };

  console.log("[delivery]", JSON.stringify(summary));
  return summary;
}
