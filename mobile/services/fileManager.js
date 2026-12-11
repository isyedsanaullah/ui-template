'use client';

/**
 * File Upload Validation & APK-Safe Blob Download Service
 * Android WebViews often block <a download="blob:...">; this abstracts Share / Filesystem / Web download.
 */

export function validateFile(
  file,
  { allowedTypes = [], maxBytes = 10 * 1024 * 1024 } = {}
) {
  if (!file) return { valid: false, error: 'No file provided.' };
  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Unsupported file type.' };
  }
  if (file.size > maxBytes) {
    const mb = Math.max(1, Math.round(maxBytes / (1024 * 1024)));
    return { valid: false, error: `File exceeds ${mb} MB limit.` };
  }
  return { valid: true, error: '' };
}

export async function pickFile({
  accept = '*/*',
  allowedTypes = [],
  maxBytes = 10 * 1024 * 1024,
  multiple = false,
} = {}) {
  if (typeof document === 'undefined') {
    throw new Error('File picker unavailable.');
  }

  return await new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.multiple = Boolean(multiple);
    input.style.display = 'none';

    const cleanup = () => input.remove();

    input.onchange = () => {
      const files = Array.from(input.files || []);
      cleanup();
      if (!files.length) {
        reject(new Error('File selection cancelled.'));
        return;
      }
      for (const file of files) {
        const check = validateFile(file, { allowedTypes, maxBytes });
        if (!check.valid) {
          reject(new Error(check.error));
          return;
        }
      }
      resolve(multiple ? files : files[0]);
    };

    document.body.appendChild(input);
    input.click();
  });
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const str = String(reader.result || '');
      resolve(str.includes(',') ? str.split(',')[1] : str);
    };
    reader.onerror = () => reject(reader.error || new Error('Failed to read file.'));
    reader.readAsDataURL(blob);
  });
}

export async function downloadBlobFile(blob, filename = 'download.pdf') {
  if (!blob) throw new Error('Empty file.');

  const capFs = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.Filesystem : null;
  const capShare = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.Share : null;

  // 1. Native Capacitor APK: write to cache directory and invoke native Android share/open sheet
  if (capFs?.writeFile && capFs?.getUri) {
    const data = await blobToBase64(blob);
    const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
    await capFs.writeFile({ path: safeName, data, directory: 'CACHE' });
    const uriRes = await capFs.getUri({ path: safeName, directory: 'CACHE' });
    if (capShare?.share && uriRes?.uri) {
      await capShare.share({ title: safeName, url: uriRes.uri });
    }
    return { ok: true, channel: 'capacitor-fs' };
  }

  // 2. Android WebView custom JS bridge if defined
  if (typeof window !== 'undefined' && window.AndroidBridge?.saveBase64File) {
    const data = await blobToBase64(blob);
    window.AndroidBridge.saveBase64File(filename, blob.type || 'application/octet-stream', data);
    return { ok: true, channel: 'android-bridge' };
  }

  // 3. Standard Web / PWA download link fallback
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  return { ok: true, channel: 'web-anchor' };
}
