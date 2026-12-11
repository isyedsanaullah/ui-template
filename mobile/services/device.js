'use client';

/**
 * Device & Platform Abstraction Layer
 * Safely bridges Capacitor, Android WebView wrappers, TWA, and standard browsers.
 */

export function getPlatformInfo() {
  if (typeof window === 'undefined') {
    return {
      platform: 'ssr',
      isAndroid: false,
      isNativeWrapper: false,
      isStandalone: false,
      userAgent: '',
    };
  }

  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const cap = window.Capacitor;
  const hasCapacitor = Boolean(cap?.isNativePlatform?.() || cap?.getPlatform?.() === 'android');
  const hasWebViewBridge = Boolean(window.AndroidBridge || /; wv\)/i.test(ua));
  const isTWA =
    isAndroid &&
    (document.referrer?.startsWith('android-app://') ||
      window.matchMedia?.('(display-mode: standalone)').matches);

  const platform = hasCapacitor
    ? 'capacitor'
    : hasWebViewBridge
      ? 'android-webview'
      : isTWA
        ? 'twa'
        : 'web';

  return {
    platform,
    isAndroid,
    isNativeWrapper: hasCapacitor || hasWebViewBridge,
    isStandalone: Boolean(window.matchMedia?.('(display-mode: standalone)').matches || hasCapacitor),
    userAgent: ua,
  };
}

export function vibrate(ms = 8) {
  if (typeof navigator !== 'undefined') {
    navigator.vibrate?.(ms);
  }
}

export async function shareContent({ title = '', text = '', url = '' } = {}) {
  const capShare = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.Share : null;
  if (capShare?.share) {
    await capShare.share({ title, text, url });
    return { shared: true, channel: 'capacitor' };
  }

  if (typeof navigator !== 'undefined' && navigator.share) {
    await navigator.share({ title, text, url });
    return { shared: true, channel: 'web-share' };
  }

  const fallback = url || text || title;
  if (fallback && typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(fallback);
    return { shared: true, channel: 'clipboard' };
  }

  return { shared: false, channel: 'unsupported' };
}

/**
 * Subscribe to Android hardware back button (Capacitor App plugin) or browser popstate.
 * Returns an unsubscribe cleanup function.
 */
export function registerBackButtonHandler(handler) {
  if (typeof window === 'undefined' || typeof handler !== 'function') {
    return () => {};
  }

  const capApp = window.Capacitor?.Plugins?.App;
  let capListener = null;

  if (capApp?.addListener) {
    Promise.resolve(capApp.addListener('backButton', (event) => handler(event))).then((handle) => {
      capListener = handle;
    });
  }

  const onPopState = (event) => handler(event);
  window.addEventListener('popstate', onPopState);

  return () => {
    window.removeEventListener('popstate', onPopState);
    capListener?.remove?.();
  };
}

export async function getAppVersion(fallback = '1.0.0') {
  const capApp = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.App : null;
  if (capApp?.getInfo) {
    try {
      const info = await capApp.getInfo();
      return {
        version: info?.version || fallback,
        build: info?.build || '1',
        name: info?.name || 'App',
      };
    } catch {
      // fall back to web version metadata
    }
  }
  return { version: fallback, build: 'web', name: 'App' };
}

export async function requestPersistentStorage() {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) {
    return false;
  }
  try {
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}
