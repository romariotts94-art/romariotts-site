import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import { dirname } from "node:path";
import { Client, Databases, Query } from "node-appwrite";

export type ContactFields = {
  name: string;
  telegram: string;
  phone: string;
  email: string;
};

export type StoredChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  source: "visitor" | "studio" | "system";
};

export type ChatSessionRecord = {
  sessionId: string;
  visitor: ContactFields;
  messages: StoredChatMessage[];
  createdAt: string;
  updatedAt: string;
  unreadForStudio: number;
  unreadForVisitor: number;
  lastMessagePreview: string;
  status?: string;
};

type AppwriteSessionRow = {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  sessionId: string;
  visitorName?: string;
  visitorTelegram?: string;
  visitorPhone?: string;
  visitorEmail?: string;
  messagesJson?: string;
  unreadForStudio?: number;
  unreadForVisitor?: number;
  lastMessagePreview?: string;
  status?: string;
};

type FallbackStore = Record<string, ChatSessionRecord>;

const endpoint = process.env.APPWRITE_ENDPOINT?.trim();
const projectId = process.env.APPWRITE_PROJECT_ID?.trim();
const apiKey = process.env.APPWRITE_API_KEY?.trim();
const databaseId = process.env.APPWRITE_DATABASE_ID?.trim();
const collectionId = process.env.APPWRITE_CHAT_COLLECTION_ID?.trim();
const fallbackStorePath = process.env.CHAT_STORE_FILE?.trim() || "/tmp/romariotts-chat-store.json";

function isConfigured() {
  return Boolean(endpoint && projectId && apiKey && databaseId && collectionId);
}

export function isChatStoreConfigured() {
  return isConfigured();
}

function ensureConfigured() {
  if (!isConfigured()) {
    throw new Error(
      "Appwrite chat is not configured. Add APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, APPWRITE_API_KEY, APPWRITE_DATABASE_ID and APPWRITE_CHAT_COLLECTION_ID."
    );
  }
}

function getDatabases() {
  ensureConfigured();

  const client = new Client().setEndpoint(endpoint!).setProject(projectId!).setKey(apiKey!);
  return new Databases(client);
}

function sanitize(value: string | null | undefined) {
  return value?.trim() || "";
}

function nowIso() {
  return new Date().toISOString();
}

function toPreview(content: string) {
  return content.replace(/\s+/g, " ").trim().slice(0, 140);
}

function parseMessages(messagesJson?: string): StoredChatMessage[] {
  if (!messagesJson) return [];

  try {
    const parsed = JSON.parse(messagesJson);
    if (!Array.isArray(parsed)) return [];

    return parsed.reduce<StoredChatMessage[]>((acc, item) => {
      const content = typeof item?.content === "string" ? item.content : "";
      if (!content.trim()) return acc;

      const role: StoredChatMessage["role"] = item?.role === "assistant" ? "assistant" : "user";
      const source: StoredChatMessage["source"] =
        item?.source === "studio" || item?.source === "system" ? item.source : "visitor";

      acc.push({
        id: typeof item?.id === "string" ? item.id : `msg_${randomUUID()}`,
        role,
        content,
        createdAt: typeof item?.createdAt === "string" ? item.createdAt : nowIso(),
        source
      });

      return acc;
    }, []);
  } catch {
    return [];
  }
}

function mapRow(row: AppwriteSessionRow): ChatSessionRecord {
  return {
    sessionId: sanitize(row.sessionId) || row.$id,
    visitor: {
      name: sanitize(row.visitorName),
      telegram: sanitize(row.visitorTelegram),
      phone: sanitize(row.visitorPhone),
      email: sanitize(row.visitorEmail)
    },
    messages: parseMessages(row.messagesJson),
    createdAt: row.$createdAt,
    updatedAt: row.$updatedAt,
    unreadForStudio: row.unreadForStudio ?? 0,
    unreadForVisitor: row.unreadForVisitor ?? 0,
    lastMessagePreview: row.lastMessagePreview || "",
    status: row.status || "new"
  };
}

function serializeMessages(messages: StoredChatMessage[]) {
  return JSON.stringify(messages);
}

function mergeVisitor(previous: ContactFields, next: Partial<ContactFields>) {
  return {
    name: sanitize(next.name) || previous.name || "",
    telegram: sanitize(next.telegram) || previous.telegram || "",
    phone: sanitize(next.phone) || previous.phone || "",
    email: sanitize(next.email) || previous.email || ""
  };
}

function appwriteErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object") {
    const code = Number((error as { code?: unknown }).code);
    const message = typeof (error as { message?: unknown }).message === "string" ? (error as { message: string }).message : fallback;
    return { code, message };
  }
  return { code: 0, message: fallback };
}

async function readFallbackStore(): Promise<FallbackStore> {
  try {
    const raw = await fs.readFile(fallbackStorePath, "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as FallbackStore) : {};
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") return {};
    return {};
  }
}

async function writeFallbackStore(store: FallbackStore) {
  await fs.mkdir(dirname(fallbackStorePath), { recursive: true });
  await fs.writeFile(fallbackStorePath, JSON.stringify(store, null, 2), "utf8");
}

async function getFallbackSession(sessionId: string) {
  const store = await readFallbackStore();
  return store[sessionId] || null;
}

async function createFallbackSession(sessionId: string, visitor: ContactFields): Promise<ChatSessionRecord> {
  const store = await readFallbackStore();
  const now = nowIso();
  const session: ChatSessionRecord = {
    sessionId,
    visitor,
    messages: [],
    createdAt: now,
    updatedAt: now,
    unreadForStudio: 0,
    unreadForVisitor: 0,
    lastMessagePreview: "",
    status: "new"
  };

  store[sessionId] = session;
  await writeFallbackStore(store);
  return session;
}

async function saveFallbackSession(sessionId: string, patch: Partial<ChatSessionRecord>): Promise<ChatSessionRecord> {
  const store = await readFallbackStore();
  const current = store[sessionId];

  if (!current) {
    throw new Error("Chat session not found.");
  }

  const next: ChatSessionRecord = {
    ...current,
    ...patch,
    visitor: patch.visitor ? { ...current.visitor, ...patch.visitor } : current.visitor,
    messages: patch.messages ?? current.messages,
    updatedAt: nowIso()
  };

  store[sessionId] = next;
  await writeFallbackStore(store);
  return next;
}

async function listFallbackSessions() {
  const store = await readFallbackStore();
  return Object.values(store).sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));
}

async function getSessionRow(sessionId: string): Promise<AppwriteSessionRow | null> {
  try {
    const databases = getDatabases();
    const result = await databases.getDocument(databaseId!, collectionId!, sessionId);

    return result as unknown as AppwriteSessionRow;
  } catch (error) {
    const normalized = appwriteErrorMessage(error, "Appwrite getRow failed.");
    if (normalized.code === 404) return null;
    throw new Error(normalized.message);
  }
}

async function createSessionRow(sessionId: string, visitor: ContactFields) {
  const databases = getDatabases();

  const result = await databases.createDocument(databaseId!, collectionId!, sessionId, {
    sessionId,
    visitorName: visitor.name,
    visitorTelegram: visitor.telegram,
    visitorPhone: visitor.phone,
    visitorEmail: visitor.email,
    messagesJson: "[]",
    unreadForStudio: 0,
    unreadForVisitor: 0,
    lastMessagePreview: "",
    status: "new"
  });

  return result as unknown as AppwriteSessionRow;
}

async function saveSessionRow(sessionId: string, patch: Record<string, unknown>) {
  const databases = getDatabases();
  const result = await databases.updateDocument(databaseId!, collectionId!, sessionId, patch);

  return result as unknown as AppwriteSessionRow;
}

async function ensureSession(sessionId: string, visitor: Partial<ContactFields>) {
  if (!isConfigured()) {
    const current = await getFallbackSession(sessionId);
    const mergedVisitor = mergeVisitor(current?.visitor || { name: "", telegram: "", phone: "", email: "" }, visitor);

    if (!current) {
      const created = await createFallbackSession(sessionId, mergedVisitor);
      return { session: created, mergedVisitor, isNew: true };
    }

    const updated = await saveFallbackSession(sessionId, { visitor: mergedVisitor });
    return { session: updated, mergedVisitor, isNew: false };
  }

  let row = await getSessionRow(sessionId);
  const mergedVisitor = mergeVisitor(
    {
      name: sanitize(row?.visitorName),
      telegram: sanitize(row?.visitorTelegram),
      phone: sanitize(row?.visitorPhone),
      email: sanitize(row?.visitorEmail)
    },
    visitor
  );

  if (!row) {
    row = await createSessionRow(sessionId, mergedVisitor);
    return { session: mapRow(row), mergedVisitor, isNew: true };
  }

  row = await saveSessionRow(sessionId, {
    visitorName: mergedVisitor.name,
    visitorTelegram: mergedVisitor.telegram,
    visitorPhone: mergedVisitor.phone,
    visitorEmail: mergedVisitor.email
  });

  return { session: mapRow(row), mergedVisitor, isNew: false };
}

export async function appendVisitorMessage(sessionId: string, visitor: Partial<ContactFields>, content: string) {
  const { session, mergedVisitor, isNew } = await ensureSession(sessionId, visitor);

  const nextMessages = [
    ...session.messages,
    {
      id: `msg_${randomUUID()}`,
      role: "user" as const,
      content,
      createdAt: nowIso(),
      source: "visitor" as const
    }
  ];

  if (!isConfigured()) {
    const updated = await saveFallbackSession(sessionId, {
      visitor: mergedVisitor,
      messages: nextMessages,
      unreadForStudio: session.unreadForStudio + 1,
      lastMessagePreview: toPreview(content),
      status: "new"
    });

    return { ...updated, createdNew: isNew };
  }

  const updated = await saveSessionRow(sessionId, {
    visitorName: mergedVisitor.name,
    visitorTelegram: mergedVisitor.telegram,
    visitorPhone: mergedVisitor.phone,
    visitorEmail: mergedVisitor.email,
    messagesJson: serializeMessages(nextMessages),
    unreadForStudio: session.unreadForStudio + 1,
    lastMessagePreview: toPreview(content),
    status: "new"
  });

  return { ...mapRow(updated), createdNew: isNew };
}

export async function appendAssistantMessage(sessionId: string, content: string, source: "studio" | "system" = "studio") {
  const session = await getSession(sessionId);
  if (!session) throw new Error("Chat session not found.");

  const nextMessages = [
    ...session.messages,
    {
      id: `msg_${randomUUID()}`,
      role: "assistant" as const,
      content,
      createdAt: nowIso(),
      source
    }
  ];

  if (!isConfigured()) {
    return await saveFallbackSession(sessionId, {
      messages: nextMessages,
      unreadForVisitor: session.unreadForVisitor + 1,
      lastMessagePreview: toPreview(content),
      status: source === "studio" ? "answered" : session.status || "new"
    });
  }

  const updated = await saveSessionRow(sessionId, {
    messagesJson: serializeMessages(nextMessages),
    unreadForVisitor: session.unreadForVisitor + 1,
    lastMessagePreview: toPreview(content),
    status: source === "studio" ? "answered" : session.status || "new"
  });

  return mapRow(updated);
}

export async function getSession(sessionId: string) {
  if (!isConfigured()) {
    return await getFallbackSession(sessionId);
  }

  const row = await getSessionRow(sessionId);
  return row ? mapRow(row) : null;
}

export async function listSessions() {
  if (!isConfigured()) {
    return await listFallbackSessions();
  }

  const databases = getDatabases();
  const result = await databases.listDocuments(databaseId!, collectionId!, [Query.orderDesc("$updatedAt"), Query.limit(100)]);

  return (result.documents as unknown as AppwriteSessionRow[]).map(mapRow);
}

export async function markVisitorRead(sessionId: string) {
  if (!isConfigured()) {
    const session = await getFallbackSession(sessionId);
    if (!session) return null;
    return await saveFallbackSession(sessionId, { unreadForVisitor: 0 });
  }

  const row = await getSessionRow(sessionId);
  if (!row) return null;

  const updated = await saveSessionRow(sessionId, { unreadForVisitor: 0 });
  return mapRow(updated);
}

export async function markStudioRead(sessionId: string) {
  if (!isConfigured()) {
    const session = await getFallbackSession(sessionId);
    if (!session) return null;
    return await saveFallbackSession(sessionId, { unreadForStudio: 0 });
  }

  const row = await getSessionRow(sessionId);
  if (!row) return null;

  const updated = await saveSessionRow(sessionId, { unreadForStudio: 0 });
  return mapRow(updated);
}

export async function getSessionSnapshotForVisitor(sessionId: string) {
  const session = await getSession(sessionId);
  if (!session) return null;
  const refreshed = await markVisitorRead(sessionId);
  if (!refreshed) return null;
  return {
    sessionId: refreshed.sessionId,
    visitor: refreshed.visitor,
    updatedAt: refreshed.updatedAt,
    messages: refreshed.messages
  };
}

export async function getSessionSnapshotForStudio(sessionId: string) {
  const session = await getSession(sessionId);
  if (!session) return null;
  const refreshed = await markStudioRead(sessionId);
  if (!refreshed) return null;
  return {
    sessionId: refreshed.sessionId,
    visitor: refreshed.visitor,
    createdAt: refreshed.createdAt,
    updatedAt: refreshed.updatedAt,
    unreadForStudio: 0,
    unreadForVisitor: refreshed.unreadForVisitor,
    lastMessagePreview: refreshed.lastMessagePreview,
    messages: refreshed.messages
  };
}

export function createChatSessionId() {
  return randomUUID();
}
