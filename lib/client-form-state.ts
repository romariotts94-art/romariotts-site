export type ClientContactProfile = {
  name: string;
  telegram: string;
  phone: string;
  email: string;
};

export type ContactLeadDraft = ClientContactProfile & {
  service: string;
  date: string;
  city: string;
  preferredContact: string;
  message: string;
  website: string;
};

export const CHAT_STORAGE_KEY = "romariotts-assistant-chat-v6";
export const CONTACT_FORM_STORAGE_KEY = "romariotts-contact-form-v6";
export const CLIENT_PROFILE_STORAGE_KEY = "romariotts-client-profile-v6";

export const emptyClientProfile: ClientContactProfile = {
  name: "",
  telegram: "",
  phone: "",
  email: ""
};

export const emptyContactLeadDraft: ContactLeadDraft = {
  ...emptyClientProfile,
  service: "",
  date: "",
  city: "",
  preferredContact: "Telegram",
  message: "",
  website: ""
};

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function safeRead<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as Partial<T>) };
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T) {
  if (!isBrowser()) return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

function safeRemove(key: string) {
  if (!isBrowser()) return;

  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore storage errors
  }
}

export function normalizeProfile(profile?: Partial<ClientContactProfile> | null): ClientContactProfile {
  return {
    name: profile?.name || "",
    telegram: profile?.telegram || "",
    phone: profile?.phone || "",
    email: profile?.email || ""
  };
}

export function loadClientProfile() {
  return normalizeProfile(safeRead(CLIENT_PROFILE_STORAGE_KEY, emptyClientProfile));
}

export function saveClientProfile(profile: Partial<ClientContactProfile>) {
  const current = loadClientProfile();
  const next = normalizeProfile({ ...current, ...profile });
  safeWrite(CLIENT_PROFILE_STORAGE_KEY, next);
  return next;
}

export function clearClientProfile() {
  safeRemove(CLIENT_PROFILE_STORAGE_KEY);
}

export function loadContactDraft() {
  const draft = safeRead(CONTACT_FORM_STORAGE_KEY, emptyContactLeadDraft);
  return {
    ...emptyContactLeadDraft,
    ...draft,
    ...normalizeProfile(draft)
  };
}

export function saveContactDraft(draft: ContactLeadDraft) {
  safeWrite(CONTACT_FORM_STORAGE_KEY, draft);
}

export function clearContactDraft() {
  safeRemove(CONTACT_FORM_STORAGE_KEY);
}
