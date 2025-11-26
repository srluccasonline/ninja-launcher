# Ninja Launcher - Offline Fallback

This Electron Forge + Vite app now includes a simple **offline fallback** page that shows when there is no internet connection. If an internet connection is available at startup (or when the app comes back online), the app will redirect to https://www.google.com.br.

How it works

- On app start, the main process (`src/main.ts`) does a DNS check for `www.google.com` to decide whether to load Google directly. If the DNS lookup is successful, the app loads `https://www.google.com.br` in the main window.
- If there's no network, the app loads the local renderer assets (your app) and shows a dedicated offline UI implemented in `src/renderer.ts`.
- The renderer has its own connectivity check (using `navigator.onLine` + a fetch to `https://www.google.com/generate_204`) to confirm connectivity and supports a retry button.

Testing (dev & production)

- Install dependencies:

```bash
npm install
```

- Run in dev (requires Vite dev server):

```bash
npm start
```

- Disable your network adapter or disconnect from the network, then run `npm start`. You should see the offline UI.

- With network enabled, `npm start` should open the app and redirect to `https://www.google.com.br`.

Implementation details

- `index.html` includes an `#app` container used by the renderer.
- `src/renderer.ts` implements the offline UI (message + retry button) and redirects to Google when online.
- `src/index.css` contains styles for the offline UI.
- `src/main.ts` performs a DNS-based online check at startup and loads Google when online.

Notes & improvements

- If you want to open Google in the user's default browser instead of the app window, we can change the redirect in the main process to use `shell.openExternal('https://www.google.com.br')`.
- For more reliable connection checks, consider probing a small resource closer to your users or adding a robust timeout/backoff strategy.

If you'd like, I can also implement the external browser open or add a separate `offline.html` file to be used if JavaScript doesn't run in the renderer.
