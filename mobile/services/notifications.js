'use client';

/**
 * Push & Local Notification Readiness Abstraction Layer
 * Wraps Capacitor PushNotifications in native builds with safe Web Notifications fallback.
 */

export async function getNotificationPermission() {
  const capPush =
    typeof window !== 'undefined' ? window.Capacitor?.Plugins?.PushNotifications : null;
  if (capPush?.checkPermissions) {
    try {
      const res = await capPush.checkPermissions();
      return res?.receive || 'prompt';
    } catch {
      return 'prompt';
    }
  }
  if (typeof Notification !== 'undefined') {
    return Notification.permission; // 'default' | 'granted' | 'denied'
  }
  return 'unsupported';
}

export async function requestNotificationPermission() {
  const capPush =
    typeof window !== 'undefined' ? window.Capacitor?.Plugins?.PushNotifications : null;
  if (capPush?.requestPermissions) {
    const res = await capPush.requestPermissions();
    return res?.receive === 'granted' ? 'granted' : 'denied';
  }
  if (typeof Notification !== 'undefined' && Notification.requestPermission) {
    return await Notification.requestPermission();
  }
  return 'unsupported';
}

export async function registerPushNotifications({ onToken, onNotification, onError } = {}) {
  const capPush =
    typeof window !== 'undefined' ? window.Capacitor?.Plugins?.PushNotifications : null;

  if (capPush?.register) {
    const perm = await requestNotificationPermission();
    if (perm !== 'granted') {
      return { registered: false, permission: perm, cleanup: () => {} };
    }

    const handles = [];
    if (capPush.addListener) {
      handles.push(
        await capPush.addListener('registration', (token) => onToken?.(token?.value || token))
      );
      handles.push(
        await capPush.addListener('registrationError', (err) => onError?.(err))
      );
      handles.push(
        await capPush.addListener('pushNotificationReceived', (notif) => onNotification?.(notif))
      );
    }
    await capPush.register();

    return {
      registered: true,
      permission: perm,
      cleanup: () => handles.forEach((h) => h?.remove?.()),
    };
  }

  const perm = await requestNotificationPermission();
  return { registered: perm === 'granted', permission: perm, cleanup: () => {} };
}
