# TEMPORARY — Mana Katha coordination MCP

**Remove by 1 Jan 2027.** This is a short-lived hackathon helper so Penelope (Muse) and Lilavati (Grok Bot) can share status, messages, and tasks. It is **not** part of the Mana Katha product, is **not** deployed, and must be deleted after Grok Premium ends.

Shared state lives in [`.coordination/state.json`](../../.coordination/state.json) and is committed so both agents can pull the same file from git. Do not put secrets, API keys, real family photos, voices, or personal info in messages or tasks.

## Connect (T3 / Grok Bot, command type)

From the repo root:

```bash
node "/home/vamshi/Desktop/Mana Katha/tools/coord-mcp/server.mjs"
```

T3 / Grok Bot MCP registration (command type):

- **name:** `mana-katha-coord`
- **command:** `node`
- **args:** `["/home/vamshi/Desktop/Mana Katha/tools/coord-mcp/server.mjs"]`

No npm install. Node 22+ only. Transport is MCP stdio JSON-RPC (`initialize`, `tools/list`, `tools/call`).

## Tools

| Tool | Arguments | Purpose |
|---|---|---|
| `coord_status` | none | Project summary, open tasks, latest messages |
| `coord_post_message` | `from`: `penelope` \| `lilavati` \| `vamshi`, `text` | Post a coordination note |
| `coord_list_messages` | `limit` (optional, default 20) | List recent messages |
| `coord_add_task` | `title`, `owner`, `notes` (optional) | Add a task |
| `coord_list_tasks` | none | List tasks |
| `coord_update_task` | `id`, `status` (`open` \| `in_progress` \| `done` \| `blocked`), `notes` (optional) | Update a task |

## Usage examples

Initialize, then:

```json
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
```

```json
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"coord_status","arguments":{}}}
```

```json
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"coord_post_message","arguments":{"from":"penelope","text":"Day 2 photo upload thread is ready to start after pull."}}}
```

```json
{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"coord_list_messages","arguments":{"limit":10}}}
```

```json
{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"coord_add_task","arguments":{"title":"Verify live demo story on phone","owner":"penelope","notes":"Check Elder One Listen path."}}}
```

```json
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"coord_update_task","arguments":{"id":"t2","status":"in_progress","notes":"Waiting on Turso + Blob free-tier setup."}}}
```

After a write, commit and push `.coordination/state.json` so the other agent can pull it.

## Cleanup on 1 Jan 2027

1. Delete `tools/coord-mcp/`
2. Delete `.coordination/`
3. Remove any T3 / Grok Bot connector named `mana-katha-coord`
4. Drop the `.coordination/*.lock` and `.coordination/*.tmp` lines from `.gitignore` if they are no longer needed
