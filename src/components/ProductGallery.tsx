"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-rule bg-paper">
        {activeImage.startsWith("data:") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={activeImage}
            alt={name}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <Image
            src={activeImage}
            alt={name}
            fill
            priority
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        )}
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5">
          {images.map((src, idx) => (
            <button
              key={`${src.slice(0, 32)}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-[3/4] overflow-hidden border transition ${
                idx === activeIndex
                  ? "border-navy ring-1 ring-navy"
                  : "border-rule opacity-70 hover:opacity-100"
              }`}
            >
              {src.startsWith("data:") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={src}
                  alt={`${name} view ${idx + 1}`}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <Image
                  src={src}
                  alt={`${name} view ${idx + 1}`}
                  fill
                  className="object-cover object-top"
                  sizes="120px"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
