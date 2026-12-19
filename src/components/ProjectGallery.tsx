import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { ProjectImage } from '../types/portfolio';
import { SmartImage } from './SmartImage';
import { Lightbox } from './Lightbox';

interface ProjectGalleryProps {
  images: ProjectImage[];
}

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return null;
  }

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <figure key={`${image.src}-${index}`} className="gallery-item">
            <button
              type="button"
              className="gallery-item__trigger"
              onClick={() => setActiveIndex(index)}
              aria-label={`Inspect full view: ${image.caption}`}
            >
              <SmartImage
                src={image.src}
                alt={image.alt}
                aspectRatio="16-10"
                fallbackLabel={image.sheetCode ? `Sheet ${image.sheetCode}` : 'Project Figure'}
              />
              <span className="gallery-item__zoom" aria-hidden="true">
                <Maximize2 size={15} />
              </span>
            </button>
            <figcaption className="gallery-item__caption">
              {image.sheetCode && (
                <span className="gallery-item__sheet">SHEET {image.sheetCode}</span>
              )}
              <span>{image.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {activeIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </>
  );
}
