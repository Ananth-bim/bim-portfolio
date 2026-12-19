import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { resolveAssetPath } from '../utils/assets';

interface SmartImageProps {
  src: string;
  alt: string;
  aspectRatio?: '16-10' | '16-9' | '4-3';
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  aspectRatio = '16-10',
  loading = 'lazy',
  fallbackLabel = 'Preview Image Slot',
}: SmartImageProps) {
  const resolvedSrc = resolveAssetPath(src);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = !resolvedSrc || failedSrc === resolvedSrc;

  return (
    <div className={`smart-image-frame smart-image-frame--${aspectRatio}`}>
      {hasError ? (
        <div
          className="smart-image-fallback"
          role="img"
          aria-label={`Missing preview image: ${alt}`}
          data-testid="smart-image-fallback"
        >
          <ImageOff size={24} aria-hidden="true" />
          <span className="smart-image-fallback__label">{fallbackLabel}</span>
          <span className="smart-image-fallback__caption">{alt}</span>
        </div>
      ) : (
        <img
          src={resolvedSrc}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailedSrc(resolvedSrc)}
        />
      )}
    </div>
  );
}
