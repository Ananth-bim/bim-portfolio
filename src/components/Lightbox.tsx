import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectImage } from '../types/portfolio';
import { SmartImage } from './SmartImage';

interface LightboxProps {
  images: ProjectImage[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const image = images[currentIndex];
  const hasMultiple = images.length > 1;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (hasMultiple && event.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % images.length);
      } else if (hasMultiple && event.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, hasMultiple, images.length, onClose, onNavigate]);

  if (!image) {
    return null;
  }

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Project image viewer"
    >
      <div className="lightbox__header">
        <span className="badge badge--accent">
          {currentIndex + 1} / {images.length}
          {image.sheetCode ? ` · SHEET ${image.sheetCode}` : ''}
        </span>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onClose}
          aria-label="Close image viewer"
        >
          <X size={18} aria-hidden="true" />
          Close
        </button>
      </div>

      <div className="lightbox__stage">
        {hasMultiple && (
          <button
            type="button"
            className="btn btn-secondary"
            aria-label="Previous image"
            onClick={() => onNavigate((currentIndex - 1 + images.length) % images.length)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
        )}

        <figure className="lightbox__figure">
          <SmartImage
            src={image.src}
            alt={image.alt}
            aspectRatio="16-9"
            loading="eager"
            fallbackLabel={image.sheetCode ? `Sheet ${image.sheetCode}` : 'Drawing Preview'}
          />
        </figure>

        {hasMultiple && (
          <button
            type="button"
            className="btn btn-secondary"
            aria-label="Next image"
            onClick={() => onNavigate((currentIndex + 1) % images.length)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        )}
      </div>

      <p className="lightbox__caption">{image.caption}</p>
    </div>
  );
}
