import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";

export const STUDIO_AUTH_COOKIE = "romariotts_studio_inbox";

function getInboxPassword() {
  return process.env.STUDIO_INBOX_PASSWORD?.trim();
}

function hashValue(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function hasInboxPasswordConfigured() {
  return Boolean(getInboxPassword());
}

export function verifyInboxPassword(password: string) {
  const expected = getInboxPassword();
  if (!expected) return false;
  return safeEqual(hashValue(password), hashValue(expected));
}

export function createInboxCookieValue() {
  const password = getInboxPassword();
  if (!password) return "";
  return hashValue(`romariotts:${password}:authorized`);
}

export async function isStudioAuthorized() {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(STUDIO_AUTH_COOKIE)?.value;
  const expected = createInboxCookieValue();
  if (!cookieValue || !expected) return false;
  return safeEqual(cookieValue, expected);
}
