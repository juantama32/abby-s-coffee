"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export interface GridImage { src: string; alt: string; width: number; height: number; caption?: string }

export function ImageGrid({ images }: { images: GridImage[] }) {
  const [open, setOpen] = useState<GridImage | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3">
        {images.map((img) => (
          <figure key={img.src} className="relative mb-3 break-inside-avoid">
            <button type="button" onClick={() => setOpen(img)} className="block w-full cursor-zoom-in overflow-hidden rounded-xl bg-sand" aria-label={`Perbesar: ${img.alt}`}>
              <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(max-width:768px) 50vw, 360px" className="h-auto w-full" />
            </button>
            {img.caption && (
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-xl bg-gradient-to-t from-black/65 to-transparent px-3 pb-2.5 pt-7 text-[13px] font-semibold text-white">
                {img.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.alt} onClick={() => setOpen(null)} className="fixed inset-0 z-[70] grid cursor-zoom-out place-items-center bg-black/85 p-4">
          <Image src={open.src} alt={open.alt} width={open.width} height={open.height} sizes="100vw" className="max-h-[92dvh] w-auto rounded-xl object-contain" />
        </div>
      )}
    </>
  );
}
