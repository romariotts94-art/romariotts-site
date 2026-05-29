import { NextResponse } from "next/server";

export const runtime = "nodejs";

function hasEnv(name: string) {
  return Boolean(process.env[name]?.trim());
}

export async function GET() {
  const contactDeliveryConfigured = (hasEnv("TELEGRAM_BOT_TOKEN") && hasEnv("TELEGRAM_CHAT_ID"))
    || (hasEnv("RESEND_API_KEY") && hasEnv("RESEND_FROM_EMAIL") && hasEnv("CONTACT_TO_EMAIL"))
    || hasEnv("WEBHOOK_URL");

  const chatConfigured = hasEnv("APPWRITE_ENDPOINT")
    && hasEnv("APPWRITE_PROJECT_ID")
    && hasEnv("APPWRITE_API_KEY")
    && hasEnv("APPWRITE_DATABASE_ID")
    && hasEnv("APPWRITE_CHAT_COLLECTION_ID");

  return NextResponse.json({
    ok: true,
    contactDeliveryConfigured,
    chatConfigured,
    studioInboxConfigured: hasEnv("STUDIO_INBOX_PASSWORD")
  });
}
