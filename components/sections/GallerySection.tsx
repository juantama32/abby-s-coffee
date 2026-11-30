import { ImageGrid, type GridImage } from "@/components/ImageGrid";
import { SectionHeading } from "@/components/SectionHeading";

const images: GridImage[] = Array.from({ length: 11 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  const landscape = i === 10;
  return {
    src: `/images/gallery-${n}.jpg`,
    alt: "Produk Abby’s Coffee",
    width: landscape ? 900 : 506,
    height: landscape ? 506 : 900,
  };
});

export function GallerySection() {
  return (
    <section id="galeri" className="bg-sand py-20">
      <div className="mx-auto max-w-wrap px-5">
        <SectionHeading label="Galeri" title="Galeri produk" lead="Botol dan cup Abby’s, siap dibawa." />
        <ImageGrid images={images} />
      </div>
    </section>
  );
}
