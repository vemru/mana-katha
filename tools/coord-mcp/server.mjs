#!/usr/bin/env node
/**
 * TEMPORARY Mana Katha coordination MCP.
 * Remove by 1 Jan 2027. Dev-only stdio JSON-RPC server; not part of the app.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SERVER_NAME = "mana-katha-coord";
const SERVER_VERSION = "0.1.0-temporary";
const SUPPORTED_PROTOCOL_VERSIONS = [
  "2025-11-25",
  "2025-06-18",
  "2025-03-26",
  "2024-11-05",
];
const ACTORS = new Set(["penelope", "lilavati", "vamshi"]);
const TASK_STATUSES = new Set(["open", "in_progress", "done", "blocked"]);
const MAX_TEXT = 2000;
const MAX_TITLE = 200;
const MAX_NOTES = 2000;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;

const SERVER_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = findRepoRoot(SERVER_DIR);
const STATE_DIR = path.join(REPO_ROOT, ".coordination");
const STATE_PATH = path.join(STATE_DIR, "state.json");
const LOCK_PATH = path.join(STATE_DIR, "state.lock");

const TOOLS = [
  {
    name: "coord_status",
    description:
      "TEMPORARY. Summarize Mana Katha project state, open tasks, and latest coordination messages. Remove by 1 Jan 2027.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "coord_post_message",
    description:
      "TEMPORARY. Post a coordination message. from must be penelope, lilavati, or vamshi. No secrets or personal family info.",
    inputSchema: {
      type: "object",
      properties: {
        from: { type: "string", enum: ["penelope", "lilavati", "vamshi"] },
        text: { type: "string", minLength: 1, maxLength: MAX_TEXT },
      },
      required: ["from", "text"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  {
    name: "coord_list_messages",
    description: "TEMPORARY. List recent coordination messages, newest last.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "integer", minimum: 1, maximum: MAX_LIMIT, default: DEFAULT_LIMIT },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "coord_add_task",
    description: "TEMPORARY. Add a coordination task with title, owner, and optional notes.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string", minLength: 1, maxLength: MAX_TITLE },
        owner: { type: "string", enum: ["penelope", "lilavati", "vamshi"] },
        notes: { type: "string", maxLength: MAX_NOTES },
      },
      required: ["title", "owner"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  {
    name: "coord_list_tasks",
    description: "TEMPORARY. List coordination tasks.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "coord_update_task",
    description: "TEMPORARY. Update a task status and optional notes by id.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", minLength: 1 },
        status: { type: "string", enum: ["open", "in_progress", "done", "blocked"] },
        notes: { type: "string", maxLength: MAX_NOTES },
      },
      required: ["id", "status"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
];

function findRepoRoot(startDir) {
  let dir = startDir;
  while (true) {
    if (fs.existsSync(path.join(dir, "MANA-KATHA-WORKING.md")) || fs.existsSync(path.join(dir, ".git"))) {
      return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) {
      throw new Error("Could not find Mana Katha repo root from coord-mcp server path.");
    }
    dir = parent;
  }
}

function nowIso() {
  return new Date().toISOString();
}

function sleepMs(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function withLock(fn) {
  fs.mkdirSync(STATE_DIR, { recursive: true });
  const started = Date.now();
  while (true) {
    try {
      const fd = fs.openSync(LOCK_PATH, "wx");
      try {
        return fn();
      } finally {
        fs.closeSync(fd);
        try {
          fs.unlinkSync(LOCK_PATH);
        } catch {
          /* lock already gone */
        }
      }
    } catch (err) {
      if (err && err.code !== "EEXIST") throw err;
      if (Date.now() - started > 5000) {
        throw new Error("Timed out waiting for .coordination/state.lock");
      }
      sleepMs(25);
    }
  }
}

function readState() {
  const raw = fs.readFileSync(STATE_PATH, "utf8");
  const state = JSON.parse(raw);
  if (!state || typeof state !== "object") {
    throw new Error("state.json is not an object");
  }
  if (!Array.isArray(state.messages)) state.messages = [];
  if (!Array.isArray(state.tasks)) state.tasks = [];
  if (!state.nextIds || typeof state.nextIds !== "object") {
    state.nextIds = { message: 1, task: 1 };
  }
  return state;
}

function writeStateAtomic(state) {
  fs.mkdirSync(STATE_DIR, { recursive: true });
  const tmpPath = path.join(STATE_DIR, `state.${process.pid}.${Date.now()}.tmp`);
  const payload = `${JSON.stringify(state, null, 2)}\n`;
  const fd = fs.openSync(tmpPath, "w");
  try {
    fs.writeFileSync(fd, payload, "utf8");
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  fs.renameSync(tmpPath, STATE_PATH);
}

function mutateState(mutator) {
  return withLock(() => {
    const state = readState();
    const result = mutator(state);
    state.updatedAt = nowIso();
    writeStateAtomic(state);
    return result;
  });
}

function requireString(value, name, max) {
  if (typeof value !== "string") {
    throw toolError(`${name} must be a string`);
  }
  const trimmed = value.trim();
  if (!trimmed) {
    throw toolError(`${name} must not be empty`);
  }
  if (trimmed.length > max) {
    throw toolError(`${name} must be at most ${max} characters`);
  }
  return trimmed;
}

function optionalString(value, name, max) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") {
    throw toolError(`${name} must be a string`);
  }
  if (value.length > max) {
    throw toolError(`${name} must be at most ${max} characters`);
  }
  return value.trim();
}

function parseLimit(value) {
  if (value === undefined || value === null) return DEFAULT_LIMIT;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1) {
    throw toolError("limit must be an integer >= 1");
  }
  return Math.min(n, MAX_LIMIT);
}

function toolError(message) {
  const err = new Error(message);
  err.isToolError = true;
  return err;
}

function nextId(state, kind, prefix) {
  const n = Number(state.nextIds[kind] || 1);
  state.nextIds[kind] = n + 1;
  return `${prefix}${n}`;
}

function callTool(name, args) {
  const input = args && typeof args === "object" ? args : {};
  switch (name) {
    case "coord_status":
      return withLock(() => {
        const state = readState();
        const openTasks = state.tasks.filter((t) => t.status !== "done");
        return {
          temporary: true,
          removeBy: "2027-01-01",
          project: state.project,
          openTaskCount: openTasks.length,
          openTasks,
          latestMessages: state.messages.slice(-5),
          updatedAt: state.updatedAt,
        };
      });
    case "coord_post_message": {
      const from = requireString(input.from, "from", 32);
      if (!ACTORS.has(from)) throw toolError("from must be penelope, lilavati, or vamshi");
      const text = requireString(input.text, "text", MAX_TEXT);
      return mutateState((state) => {
        const message = { id: nextId(state, "message", "m"), from, text, at: nowIso() };
        state.messages.push(message);
        return { ok: true, message };
      });
    }
    case "coord_list_messages": {
      const limit = parseLimit(input.limit);
      return withLock(() => {
        const state = readState();
        const messages = state.messages.slice(-limit);
        return { count: messages.length, total: state.messages.length, messages };
      });
    }
    case "coord_add_task": {
      const title = requireString(input.title, "title", MAX_TITLE);
      const owner = requireString(input.owner, "owner", 32);
      if (!ACTORS.has(owner)) throw toolError("owner must be penelope, lilavati, or vamshi");
      const notes = optionalString(input.notes, "notes", MAX_NOTES);
      return mutateState((state) => {
        const task = {
          id: nextId(state, "task", "t"),
          title,
          owner,
          notes,
          status: "open",
          createdAt: nowIso(),
          updatedAt: nowIso(),
        };
        state.tasks.push(task);
        return { ok: true, task };
      });
    }
    case "coord_list_tasks":
      return withLock(() => {
        const state = readState();
        return { count: state.tasks.length, tasks: state.tasks };
      });
    case "coord_update_task": {
      const id = requireString(input.id, "id", 64);
      const status = requireString(input.status, "status", 32);
      if (!TASK_STATUSES.has(status)) {
        throw toolError("status must be open, in_progress, done, or blocked");
      }
      const notes = input.notes === undefined ? undefined : optionalString(input.notes, "notes", MAX_NOTES);
      return mutateState((state) => {
        const task = state.tasks.find((t) => t.id === id);
        if (!task) throw toolError(`Unknown task id: ${id}`);
        task.status = status;
        if (notes !== undefined) task.notes = notes;
        task.updatedAt = nowIso();
        return { ok: true, task };
      });
    }
    default:
      throw toolError(`Unknown tool: ${name}`);
  }
}

function negotiateProtocol(requested) {
  if (typeof requested === "string" && SUPPORTED_PROTOCOL_VERSIONS.includes(requested)) {
    return requested;
  }
  return "2025-03-26";
}

function jsonRpcResult(id, result) {
  return { jsonrpc: "2.0", id, result };
}

function jsonRpcError(id, code, message, data) {
  const error = { code, message };
  if (data !== undefined) error.data = data;
  return { jsonrpc: "2.0", id: id ?? null, error };
}

function handleRequest(msg) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return jsonRpcError(msg && msg.id, -32600, "Invalid Request");
  }

  const isNotification = msg.id === undefined || msg.id === null;
  const { method, params, id } = msg;

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return null;
  }
  if (method === "ping") {
    return isNotification ? null : jsonRpcResult(id, {});
  }
  if (method === "initialize") {
    const requested = params && params.protocolVersion;
    return jsonRpcResult(id, {
      protocolVersion: negotiateProtocol(requested),
      capabilities: { tools: {} },
      serverInfo: { name: SERVER_NAME, version: SERVER_VERSION },
      instructions:
        "TEMPORARY Mana Katha coordination MCP for Penelope, Lilavati, and Vamshi. Remove by 1 Jan 2027. Shared state lives in .coordination/state.json. Do not store secrets or personal family info.",
    });
  }
  if (method === "tools/list") {
    return jsonRpcResult(id, {
      tools: TOOLS.map(({ name, description, inputSchema, annotations }) => ({
        name,
        description,
        inputSchema,
        annotations,
      })),
    });
  }
  if (method === "tools/call") {
    const name = params && params.name;
    try {
      const result = callTool(name, params && params.arguments);
      return jsonRpcResult(id, {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        isError: false,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      if (err && err.isToolError) {
        return jsonRpcResult(id, {
          content: [{ type: "text", text: message }],
          isError: true,
        });
      }
      return jsonRpcError(id, -32603, message);
    }
  }

  if (isNotification) return null;
  return jsonRpcError(id, -32601, `Method not found: ${method}`);
}

let buffer = Buffer.alloc(0);
let framing = null; // "ndjson" | "content-length"

function detectFraming(buf) {
  const preview = buf.toString("utf8", 0, Math.min(buf.length, 32));
  if (/^content-length:/i.test(preview)) return "content-length";
  return "ndjson";
}

function writeMessage(msg) {
  const json = JSON.stringify(msg);
  if (framing === "content-length") {
    const payload = Buffer.from(json, "utf8");
    process.stdout.write(`Content-Length: ${payload.length}\r\n\r\n`);
    process.stdout.write(payload);
    return;
  }
  process.stdout.write(`${json}\n`);
}

function consumeNdjson() {
  while (true) {
    const idx = buffer.indexOf(0x0a);
    if (idx === -1) return;
    let line = buffer.subarray(0, idx).toString("utf8");
    buffer = buffer.subarray(idx + 1);
    if (line.endsWith("\r")) line = line.slice(0, -1);
    if (!line.trim()) continue;
    dispatchRaw(line);
  }
}

function consumeContentLength() {
  while (true) {
    const headerEnd = indexOfHeaderEnd(buffer);
    if (headerEnd === -1) return;
    const header = buffer.subarray(0, headerEnd.index).toString("utf8");
    const match = /content-length:\s*(\d+)/i.exec(header);
    if (!match) {
      buffer = buffer.subarray(headerEnd.index + headerEnd.sepLen);
      continue;
    }
    const length = Number(match[1]);
    const bodyStart = headerEnd.index + headerEnd.sepLen;
    if (buffer.length < bodyStart + length) return;
    const body = buffer.subarray(bodyStart, bodyStart + length).toString("utf8");
    buffer = buffer.subarray(bodyStart + length);
    dispatchRaw(body);
  }
}

function indexOfHeaderEnd(buf) {
  const crlf = buf.indexOf("\r\n\r\n");
  if (crlf !== -1) return { index: crlf, sepLen: 4 };
  const lf = buf.indexOf("\n\n");
  if (lf !== -1) return { index: lf, sepLen: 2 };
  return -1;
}

function dispatchRaw(raw) {
  let msg;
  try {
    msg = JSON.parse(raw);
  } catch {
    writeMessage(jsonRpcError(null, -32700, "Parse error"));
    return;
  }
  const reply = handleRequest(msg);
  if (reply) writeMessage(reply);
}

process.stdin.on("data", (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);
  if (!framing) framing = detectFraming(buffer);
  if (framing === "content-length") consumeContentLength();
  else consumeNdjson();
});

process.stdin.on("end", () => {
  process.exit(0);
});

process.stdin.resume();
