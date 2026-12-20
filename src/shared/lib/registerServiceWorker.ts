/**
 * Registers the production service worker for static asset caching and offline shell support.
 * Skipped in development so Vite HMR is never intercepted.
 */
export function registerServiceWorker(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) {
    return;
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((registration) => {
        // Check for updated service worker in the background
        registration.update().catch(() => {});
      })
      .catch((error) => {
        console.error('[SW] Registration failed:', error);
      });
  });
}
