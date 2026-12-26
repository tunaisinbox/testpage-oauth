# NekoBox OAuth Test

## Files
- `public/index.html`: OAuth SDK test page
- `src/index.js`: Worker entry point and API health endpoint
- `wrangler.jsonc`: Cloudflare Worker configuration

## Deploy
From this directory:

```bash
npx wrangler deploy
```

## Add the client secret
Set the secret on this Worker (not in `index.html` or GitHub):

```bash
npx wrangler secret put NEKOBOX_CLIENT_SECRET
```

Enter the secret when prompted. Do not commit the secret to the repository.

The `/api/health` endpoint only reports whether the secret exists. It never returns the secret value.

## Important
This package checks that the SDK script loads and that the Worker API responds.
It does not implement the OAuth authorization-code flow, callback validation,
or token exchange. Those require the exact NekoBox OAuth server/API specification.
