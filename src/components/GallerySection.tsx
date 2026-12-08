import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS, GUEST_TESTIMONIALS } from '../data/ocafeData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#F9F8F6] scroll-mt-20">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#9A7B4F] mb-3">
              Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#141413] leading-[1.12]">
              Inside O Café.
            </h2>
          </div>
          <p className="text-sm text-[#6B6965] max-w-sm">
            Click any photo to take a closer look at our dining room, buffet counters, and evening seating.
          </p>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {GALLERY_PHOTOS.map((photo, index) => {
            const colSpanClass =
              index === 0
                ? 'md:col-span-7'
                : index === 1
                  ? 'md:col-span-5'
                  : index === 2
                    ? 'md:col-span-4'
                    : index === 3
                      ? 'md:col-span-5'
                      : 'md:col-span-3';

            const aspectClass =
              index === 0 || index === 3
                ? 'aspect-[16/10]'
                : index === 4
                  ? 'aspect-[4/3] md:aspect-[3/4]'
                  : 'aspect-[4/3]';

            return (
              <figure key={photo.id} className={`${colSpanClass} flex flex-col`}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Inspect ${photo.title}`}
                  className={`group relative w-full ${aspectClass} overflow-hidden rounded-sm border border-[#E6E3DD] bg-[#EAE6DE] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    caption={photo.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <span className="text-sm font-medium text-[#141413]">
                    {photo.title}
                  </span>
                  <span className="text-xs text-[#6B6965]">{photo.caption}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Claim-Adjacent Guest Perspectives */}
        <div className="mt-20 pt-14 border-t border-[#E6E3DD]">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-10">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141413]">
              What guests say
            </h3>
            <p className="text-xs text-[#6B6965] tabular-nums">
              Rated 4.7 / 5 across Google and Coimbatore dining guides
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {GUEST_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="flex flex-col justify-between p-6 bg-[#FFFFFF] border border-[#E6E3DD] rounded-sm"
              >
                <p className="text-[15px] text-[#2B2A28] leading-[1.68] mb-6">
                  “{item.quote}”
                </p>
                <footer className="pt-4 border-t border-[#F1EFEA]">
                  <p className="text-sm font-semibold text-[#141413]">{item.author}</p>
                  <p className="text-xs text-[#6B6965] mt-0.5">{item.context}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#141413]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 no-print"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[#F9F8F6] mb-4">
              <div>
                <p className="font-serif text-xl sm:text-2xl font-medium">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-[#C8C4BC] tabular-nums">
                  {lightboxIndex + 1} / {GALLERY_PHOTOS.length} · {activePhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#2B2A28] text-[#F9F8F6] hover:bg-[#3A3835] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#0E0E0D] rounded-sm overflow-hidden border border-[#2B2A28]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                caption={activePhoto.title}
                loading="eager"
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>

            <div className="flex items-center justify-between mt-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-sm text-[#F9F8F6] bg-[#2B2A28] hover:bg-[#3A3835] rounded-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-sm text-[#F9F8F6] bg-[#2B2A28] hover:bg-[#3A3835] rounded-sm transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
