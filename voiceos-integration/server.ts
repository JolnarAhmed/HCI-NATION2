import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "dear-diary", version: "1.0.0" });

function config() {
  const base = process.env.DEAR_DIARY_API_URL?.replace(/\/+$/, "");
  const token = process.env.DEAR_DIARY_ACCESS_TOKEN;
  if (!base || !token) throw new Error("Configure the Dear Diary API URL and your personal access token in VoiceOS.");
  if (!base.startsWith("https://")) throw new Error("Dear Diary API URL must use HTTPS.");
  return { base, token };
}

async function api(path: string, init: RequestInit = {}) {
  const { base, token } = config();
  const response = await fetch(`${base}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...init.headers,
    },
    signal: AbortSignal.timeout(12_000),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || `Dear Diary API returned ${response.status}.`);
  return payload;
}

const result = (data: unknown, blocks: Array<Record<string, unknown> & { type: string }>) => ({
  content: [{ type: "text" as const, text: JSON.stringify({ data, _voiceos_glance: { blocks } }) }],
});

server.registerTool("search_journal_entries", {
  title: "Search journal entries",
  description: "Search the signed-in user's private journal entries by words or topic. Use when the user asks to find, recall, or search diary memories.",
  inputSchema: { query: z.string().min(1).max(200) },
}, async ({ query }) => {
  const data = await api(`/api/voice/entries?query=${encodeURIComponent(query)}`);
  return result(data, [
    { type: "header", title: "Dear Diary", icon: "book-open", trailing: "Search results" },
    { type: "text", text: `${data.entries?.length ?? 0} matching entries` },
    ...(data.entries || []).slice(0, 3).map((entry: any) => ({ type: "keyValue", pairs: [["Title", entry.title], ["Date", entry.createdAt]] })),
  ].slice(0, 3));
});

server.registerTool("create_journal_entry", {
  title: "Create journal entry",
  description: "Create a private journal entry for the signed-in user. Use when the user asks to write, save, or record a new diary entry.",
  inputSchema: { title: z.string().min(1).max(120), body: z.string().min(1).max(20000) },
}, async ({ title, body }) => {
  const data = await api("/api/voice/entries", { method: "POST", body: JSON.stringify({ title, body }) });
  return result(data, [
    { type: "header", title: "Dear Diary", icon: "book-open", trailing: "Saved" },
    { type: "keyValue", pairs: [["Entry", title], ["Status", "Saved privately"]] },
  ]);
});

server.registerTool("create_time_capsule", {
  title: "Create time capsule",
  description: "Create a future-locked time capsule for the signed-in user. Use when the user asks to seal a letter or memory for a future date.",
  inputSchema: {
    title: z.string().min(1).max(120),
    body: z.string().min(1).max(20000),
    unlockAt: z.string().datetime(),
  },
}, async ({ title, body, unlockAt }) => {
  if (new Date(unlockAt).getTime() <= Date.now()) throw new Error("Choose a future unlock date.");
  const data = await api("/api/voice/capsules", { method: "POST", body: JSON.stringify({ title, body, unlockAt }) });
  return result(data, [
    { type: "header", title: "Dear Diary", icon: "lock", trailing: "Sealed" },
    { type: "keyValue", pairs: [["Capsule", title], ["Unlocks", new Date(unlockAt).toLocaleString()]] },
  ]);
});

server.registerTool("get_journal_summary", {
  title: "Journal overview",
  description: "Get the signed-in user's journal counts and recent activity. Use when the user asks for a diary overview or how many memories they have saved.",
  inputSchema: {},
}, async () => {
  const data = await api("/api/voice/summary");
  return result(data, [
    { type: "header", title: "Dear Diary", icon: "book-open", trailing: "Your journal" },
    { type: "stats", items: [
      { label: "Entries", value: String(data.entryCount ?? 0) },
      { label: "Capsules", value: String(data.capsuleCount ?? 0) },
    ] },
  ]);
});

await server.connect(new StdioServerTransport());
