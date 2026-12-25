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
    <div className="space-y-4">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-stone bg-sand/40">
        <Image
          src={activeImage}
          alt={name}
          fill
          priority
          className="object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-[3/4] overflow-hidden rounded-lg border transition ${
                idx === activeIndex
                  ? "border-charcoal ring-1 ring-charcoal"
                  : "border-stone opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`${name} view ${idx + 1}`}
                fill
                className="object-cover object-top"
                sizes="120px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
