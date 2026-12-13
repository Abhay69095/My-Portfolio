/**
 * Utility to resize and compress image files client-side before storing or transmitting.
 * Ensures the output string is safely within Cloud Firestore's 1 MiB document limit
 * (targeting < 350 KB per image) while preserving sharp visual clarity.
 */
export async function compressImageFile(
  file: File,
  maxWidth = 1200,
  maxHeight = 630,
  initialQuality = 0.8,
  preferredFormat: 'image/jpeg' | 'image/webp' | 'auto' = 'image/jpeg'
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Failed to load image element'));
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Calculate aspect ratio scale
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          return resolve(event.target?.result as string);
        }

        // Fill white background for non-transparent JPEG rendering
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        // Select format: use JPEG or WebP (both support lossy compression ratio)
        // Note: canvas.toDataURL('image/png') ignores quality argument and creates huge payloads!
        let format: string = preferredFormat;
        if (format === 'auto') {
          format = 'image/jpeg';
        }

        let currentQuality = initialQuality;
        let dataUrl: string;

        try {
          dataUrl = canvas.toDataURL(format, currentQuality);
        } catch {
          dataUrl = canvas.toDataURL('image/jpeg', currentQuality);
        }

        // Hard Firestore threshold: maximum 400,000 characters (~300 KB)
        // Ensures document total size easily stays below Firestore's 1,048,576 bytes limit
        const MAX_BASE64_LENGTH = 400_000;
        let iterations = 0;

        while (dataUrl.length > MAX_BASE64_LENGTH && iterations < 5) {
          iterations++;
          currentQuality = Math.max(0.45, currentQuality - 0.12);
          width = Math.round(width * 0.85);
          height = Math.round(height * 0.85);

          canvas.width = width;
          canvas.height = height;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);

          dataUrl = canvas.toDataURL('image/jpeg', currentQuality);
        }

        resolve(dataUrl);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}
