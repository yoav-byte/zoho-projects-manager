# Zoho Projects Manager

Next.js app that displays all Zoho Projects from an organization portal via the Zoho Projects REST API.

## Stack

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v3
- **API:** Zoho Projects REST API v3 (server-side, via `fetch` with `next: { revalidate: 60 }`)
- **Auth:** Zoho OAuth 2.0 — access token stored in `.env.local`

## Project Structure

```
src/
  app/
    layout.tsx       # Root layout — RTL, Hebrew, global CSS
    page.tsx         # Main page — fetches & displays all projects (Server Component)
    globals.css      # Tailwind directives + CSS variables
  components/
    ProjectCard.tsx  # Card UI for a single project
  lib/
    zoho.ts          # Zoho API client (getProjects, getPortalId, zohoFetch)
```

## Environment Variables

Copy `.env.local.example` → `.env.local` and fill in:

| Variable | Required | Description |
|---|---|---|
| `ZOHO_ACCESS_TOKEN` | Yes | OAuth access token from api-console.zoho.com |
| `ZOHO_PORTAL_ID` | No | Portal ID — auto-fetched from `/portals/` if omitted |
| `ZOHO_API_BASE_URL` | No | Defaults to `https://projectsapi.zoho.com/restapi` |

## Getting a Zoho Access Token

1. Go to [Zoho API Console](https://api-console.zoho.com/)
2. Create a **Self Client**
3. Generate a token with scopes:
   - `ZohoProjects.portals.READ`
   - `ZohoProjects.projects.READ`
4. Paste the token into `.env.local` as `ZOHO_ACCESS_TOKEN`

> Access tokens expire after 1 hour. For production use, implement the refresh-token flow in `src/lib/zoho.ts`.

## Running Locally

```bash
npm install
cp .env.local.example .env.local
# Fill in ZOHO_ACCESS_TOKEN in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Key Design Decisions

- **Server Components only** — API calls happen server-side; no token is exposed to the browser.
- **`force-dynamic`** on the main page — ensures fresh data on every request instead of stale cache.
- **`revalidate: 60`** on individual fetch calls — ISR-compatible if you remove `force-dynamic` later.
- **RTL layout** — `<html dir="rtl" lang="he">` in layout.tsx; all UI labels are in Hebrew.
- **Portal auto-discovery** — if `ZOHO_PORTAL_ID` is not set, the app calls `/portals/` and picks the default portal automatically.

## MCP Server (Claude AI Integration)

Connected to Zoho's hosted MCP server via HTTP — no local installation required.

The `.mcp.json` file points Claude Code directly to the Zoho MCP endpoint for this portal.

### Setup for a new developer

```bash
cp .mcp.json.example .mcp.json
# Replace the URL with your own Zoho MCP endpoint from:
# Zoho Projects → Settings → Developer Space → MCP
```

`.mcp.json` is gitignored. The URL contains an auth token — do not commit it.

### Available tools (once connected)

Claude can call these tools directly in conversation:
- `list_projects`, `get_project`, `create_project`, `update_project`
- `list_tasks`, `get_task`, `create_task`, `update_task`
- `list_milestones`, `list_bugs`, `list_users`, and more

### Reload after updating `.mcp.json`

Restart the Claude Code session after changing `.mcp.json`.

## Extending

- **Refresh token flow:** implement `refreshAccessToken()` in `src/lib/zoho.ts` using `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET`, `ZOHO_REFRESH_TOKEN`.
- **Project detail page:** add `src/app/projects/[id]/page.tsx` and call `/portal/{portalId}/projects/{id}/`.
- **Tasks view:** call `/portal/{portalId}/projects/{id}/tasks/` within the detail page.
- **Search/filter:** add a Client Component wrapper around the grid and filter by `project.status` or `project.name`.
