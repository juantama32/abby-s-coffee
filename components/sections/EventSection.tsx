import { ImageGrid, type GridImage } from "@/components/ImageGrid";
import { SectionHeading } from "@/components/SectionHeading";

const captions = [
  "Lagoon Weekend Market",
  "Kingdom Verse Open Market",
  "Kingdom Verse Open Market",
  "Booth Abby’s Coffee",
  "Meet Our Signature",
];

const images: GridImage[] = captions.map((c, i) => ({
  src: `/images/event-${i + 1}.jpg`,
  alt: c,
  caption: c,
  width: 506,
  height: 900,
}));

export function EventSection() {
  return (
    <section id="event" className="bg-paper py-20">
      <div className="mx-auto max-w-wrap px-5">
        <SectionHeading label="Event" title="Galeri event" lead="Kegiatan dan booth Abby’s Coffee." />
        <ImageGrid images={images} />
      </div>
    </section>
  );
}
