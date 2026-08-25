/**
 * Utility functions for handling image file reading, compression, and validation
 */

export interface ProcessedImageResult {
  dataUrl: string;
  fileName: string;
  fileSizeKb: number;
  width: number;
  height: number;
  mimeType: string;
}

/**
 * Reads a File object and compresses/resizes it onto a Canvas to produce a compact DataURL
 * suitable for localStorage and Supabase without choking bandwidth or storage.
 */
export async function processImageFile(
  file: File,
  maxDimension: number = 800,
  quality: number = 0.88
): Promise<ProcessedImageResult> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Selected file is not an image.'));
      return;
    }

    const reader = new FileReader();

    reader.onerror = () => {
      reject(new Error('Failed to read image file.'));
    };

    reader.onload = (e) => {
      const rawDataUrl = e.target?.result as string;
      if (!rawDataUrl) {
        reject(new Error('Empty image payload.'));
        return;
      }

      // If it's an SVG, we can keep the raw data URL
      if (file.type === 'image/svg+xml') {
        const sizeKb = Math.round(file.size / 1024);
        resolve({
          dataUrl: rawDataUrl,
          fileName: file.name,
          fileSizeKb: sizeKb,
          width: 400,
          height: 400,
          mimeType: file.type,
        });
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Failed to decode image.'));
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Calculate aspect ratio downscaling
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          // Fallback to raw data url if canvas context unavailable
          resolve({
            dataUrl: rawDataUrl,
            fileName: file.name,
            fileSizeKb: Math.round(file.size / 1024),
            width: img.width,
            height: img.height,
            mimeType: file.type,
          });
          return;
        }

        // Enable high quality image smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        // Draw image onto canvas
        ctx.drawImage(img, 0, 0, width, height);

        // Export as JPEG or WEBP for compact size
        const outputMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        const compressedDataUrl = canvas.toDataURL(outputMime, quality);
        const approxSizeKb = Math.round((compressedDataUrl.length * 3) / 4 / 1024);

        resolve({
          dataUrl: compressedDataUrl,
          fileName: file.name,
          fileSizeKb: approxSizeKb,
          width,
          height,
          mimeType: outputMime,
        });
      };

      img.src = rawDataUrl;
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Curated list of high-definition developer avatars / portraits
 */
export const SAMPLE_AVATARS = [
  {
    id: 'cyber-dev-1',
    name: 'Cyberpunk Lead (Current)',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dev-modern-2',
    name: 'Modern Software Architect',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dev-tech-3',
    name: 'Cloud Infrastructure Engineer',
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dev-ai-4',
    name: 'AI & Research Scientist',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dev-creative-5',
    name: 'Creative Tech Lead',
    url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dev-minimal-6',
    name: 'Systems Architect',
    url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
];
