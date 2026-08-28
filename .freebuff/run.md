# Run Doc — Dukia Desktop Preview

## How to reproduce artifacts

No build artifacts needed. Just `npm install` (or `pnpm install`) and run the dev server.

## How to run the server

```bash
cd /Users/akofe/Documents/Websites/DukiaApp
/opt/homebrew/bin/node node_modules/.bin/vite --port 5174 --host
```

Detached via Terminal `do script` (osascript). PID found via `lsof -ti:5174`.

**Cleanup:**
```bash
launchctl remove com.dukia.vite 2>/dev/null
```

## Dummy Accounts

| Role | Email | Password |
|------|-------|----------|
| Tenant | tenant@dukia.com | password123 |
| Landlord | landlord@dukia.com | password123 |
| Service Provider | service@dukia.com | password123 |

## Routes

| Route | Access |
|-------|--------|
| `/dashboard/tenant` | Tenant only |
| `/dashboard/landlord` | Landlord only |
| `/dashboard/service` | Service Provider only |
