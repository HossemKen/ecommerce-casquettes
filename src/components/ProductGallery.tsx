"use client";

import { useState } from "react";

const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><rect width='100%25' height='100%25' fill='%2316161a'/><text x='50%25' y='50%25' fill='%238a8a92' font-family='sans-serif' font-size='26' text-anchor='middle' dominant-baseline='middle'>No image</text></svg>";

export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const pics = images.length > 0 ? images : [FALLBACK_IMG];
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-ink-line bg-ink-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pics[active]}
          alt={name}
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
          }}
        />
      </div>

      {pics.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {pics.slice(0, 5).map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative aspect-square overflow-hidden rounded-xl border transition ${
                i === active
                  ? "border-volt"
                  : "border-ink-line opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${name} ${i + 1}`}
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
