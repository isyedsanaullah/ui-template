'use client';

/**
 * Network Connectivity Abstraction Layer
 * Uses Capacitor Network plugin when running inside APK, or navigator.onLine on web.
 */

export function isOnlineNow() {
  if (typeof navigator === 'undefined') return true;
  return Boolean(navigator.onLine);
}

export async function getNetworkStatus() {
  const capNet = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.Network : null;
  if (capNet?.getStatus) {
    try {
      const status = await capNet.getStatus();
      return {
        connected: Boolean(status?.connected),
        connectionType: status?.connectionType || 'unknown',
      };
    } catch {
      // fallback below
    }
  }

  const conn = typeof navigator !== 'undefined' ? navigator.connection : null;
  return {
    connected: isOnlineNow(),
    connectionType: conn?.effectiveType || (isOnlineNow() ? 'wifi/cellular' : 'none'),
  };
}

export function subscribeNetworkStatus(callback) {
  if (typeof window === 'undefined' || typeof callback !== 'function') {
    return () => {};
  }

  const capNet = window.Capacitor?.Plugins?.Network;
  let capHandle = null;

  if (capNet?.addListener) {
    Promise.resolve(
      capNet.addListener('networkStatusChange', (status) => {
        callback({
          connected: Boolean(status?.connected),
          connectionType: status?.connectionType || 'unknown',
        });
      })
    ).then((handle) => {
      capHandle = handle;
    });
  }

  const onOnline = () => callback({ connected: true, connectionType: 'unknown' });
  const onOffline = () => callback({ connected: false, connectionType: 'none' });

  window.addEventListener('online', onOnline);
  window.addEventListener('offline', onOffline);

  return () => {
    window.removeEventListener('online', onOnline);
    window.removeEventListener('offline', onOffline);
    capHandle?.remove?.();
  };
}
