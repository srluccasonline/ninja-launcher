/**
 * This file will automatically be loaded by vite and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 *
 * To enable Node.js integration in this file, open up `main.ts` and enable the `nodeIntegration`
 * flag:
 *
 * ```
 *  // Create the browser window.
 *  mainWindow = new BrowserWindow({
 *    width: 800,
 *    height: 600,
 *    webPreferences: {
 *      nodeIntegration: true
 *    }
 *  });
 * ```
 */

import './index.css';

console.log(
  '👋 This message is being logged by "renderer.ts", included via Vite',
);

const app = document.getElementById('app');

if (!app) {
  console.error('App root element not found');
}

async function checkConnectivity() {
  // Quick check: navigator.onLine is a good hint but not definitive
  if (!navigator.onLine) return false;

  // Try to fetch a tiny resource; use Google generate_204 which responds with status 204
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    // Use `no-cors` - success here indicates we can contact the host even if opaque
    await fetch('https://www.google.com/generate_204', {
      mode: 'no-cors',
      cache: 'no-cache',
      signal: controller.signal,
    });
    clearTimeout(timeout);
    return true;
  } catch (e) {
    return false;
  }
}

function showOfflineUI() {
  if (!app) return;
  app.innerHTML = `
    <div class="offline-wrapper">
      <h1>Sem conexão</h1>
      <p>Parece que você está sem internet. Esse é o modo offline.</p>
      <button class="offline-retry">Tentar novamente</button>
    </div>
  `;
  const btn = document.querySelector('.offline-retry');
  btn?.addEventListener('click', async () => {
    const ok = await checkConnectivity();
    if (ok) {
      redirectToOnline();
    } else {
      // Flash a small animation or console
      console.warn('Ainda sem internet');
    }
  });
}

function redirectToOnline() {
  // Redirect to the desired external URL
  window.location.href = 'https://www.google.com.br';
}

async function init() {
  const online = await checkConnectivity();
  if (online) {
    redirectToOnline();
  } else {
    showOfflineUI();
  }
}

init();

// Listen to online/offline events to dynamically react
window.addEventListener('online', () => {
  redirectToOnline();
});

window.addEventListener('offline', () => {
  showOfflineUI();
});
