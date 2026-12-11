'use client';

/**
 * Camera Access Abstraction Layer
 * Uses Capacitor Camera plugin inside native APK or validated HTML5 <input capture> on Web/WebView.
 */

const DEFAULT_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function validatePhotoFile(file, { allowedTypes = DEFAULT_TYPES, maxBytes = 8 * 1024 * 1024 }) {
  if (!file) return 'No photo selected.';
  if (allowedTypes.length && !allowedTypes.includes(file.type)) {
    return 'Unsupported image format. Choose JPG, PNG, or WebP.';
  }
  if (file.size > maxBytes) {
    const mb = Math.round(maxBytes / (1024 * 1024));
    return `Image exceeds maximum size of ${mb} MB.`;
  }
  return '';
}

export async function capturePhoto({
  maxBytes = 8 * 1024 * 1024,
  allowedTypes = DEFAULT_TYPES,
  facingMode = 'environment',
  quality = 85,
} = {}) {
  const capCamera = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.Camera : null;

  if (capCamera?.getPhoto) {
    const photo = await capCamera.getPhoto({
      quality,
      resultType: 'uri',
      source: 'PROMPT',
      direction: facingMode === 'user' ? 'FRONT' : 'REAR',
    });
    if (!photo?.webPath) throw new Error('Camera capture cancelled.');
    const response = await fetch(photo.webPath);
    const blob = await response.blob();
    const ext = photo.format || 'jpeg';
    const file = new File([blob], `photo-${Date.now()}.${ext}`, {
      type: blob.type || `image/${ext}`,
    });
    const err = validatePhotoFile(file, { allowedTypes, maxBytes });
    if (err) throw new Error(err);
    return { file, previewUrl: photo.webPath };
  }

  if (typeof document === 'undefined') {
    throw new Error('Camera unavailable outside browser.');
  }

  return await new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = allowedTypes.join(',');
    input.setAttribute('capture', facingMode);
    input.style.display = 'none';

    const cleanup = () => input.remove();

    input.onchange = () => {
      const file = input.files?.[0];
      cleanup();
      if (!file) {
        reject(new Error('Camera capture cancelled.'));
        return;
      }
      const err = validatePhotoFile(file, { allowedTypes, maxBytes });
      if (err) {
        reject(new Error(err));
        return;
      }
      resolve({ file, previewUrl: URL.createObjectURL(file) });
    };

    document.body.appendChild(input);
    input.click();
  });
}
