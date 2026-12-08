import gallery from "@/data/product-gallery.json";
import testimonialsData from "@/data/testimonials.json";

export const categoryLabels: Record<string, string> = {
  playeras: "Playeras", termos: "Termos", tazas: "Tazas", vasos: "Vasos", tarros: "Tarros",
  stickers: "Stickers", viniles: "Corte a vinil", globos: "Globos", kits: "Kits",
  "regalos-y-arreglos": "Papelería creativa", cuadros: "Cuadros",
};

// Cada colección corresponde a un solo tipo de producto.
const collectionDefinitions = [
  { id: "playeras", label: categoryLabels.playeras, featured: [102, 24, 39] },
  { id: "termos", label: categoryLabels.termos, featured: [85, 86, 57] },
  { id: "tazas", label: categoryLabels.tazas, featured: [84, 82] },
  { id: "vasos", label: categoryLabels.vasos, featured: [90] },
  { id: "tarros", label: categoryLabels.tarros, featured: [96] },
  { id: "stickers", label: categoryLabels.stickers, featured: [75, 88, 4, 5, 6, 3, 76, 79] },
  { id: "viniles", label: categoryLabels.viniles, featured: [22, 78, 100] },
  { id: "globos", label: categoryLabels.globos, featured: [11, 12, 14] },
  { id: "kits", label: categoryLabels.kits, featured: [18, 20, 83] },
  { id: "regalos-y-arreglos", label: categoryLabels["regalos-y-arreglos"], featured: [72] },
  { id: "cuadros", label: categoryLabels.cuadros, featured: [1] },
];

export type GalleryItem = { src: string; thumb: string; alt: string; label: string; width: number; height: number };

export function thumbOf(src: string) {
  const slash = src.lastIndexOf("/");
  return `${src.slice(0, slash)}/thumbs/${src.slice(slash + 1).replace(/\.(jpe?g|png|webp)$/i, ".webp")}`;
}

export const collections = collectionDefinitions.map((collection) => {
  const raw = gallery.filter((item) => item.category === collection.id);
  const ordered = [
    ...collection.featured.map((id) => raw.find((item) => item.id === id)).filter((item) => item !== undefined),
    ...raw.filter((item) => !collection.featured.includes(item.id)),
  ];
  const items: GalleryItem[] = ordered.map((item, index) => {
    const label = categoryLabels[item.category] ?? item.category;
    return {
      src: item.src,
      thumb: thumbOf(item.src),
      label,
      alt: `${label} — trabajo ${index + 1} de ${ordered.length} de Studio Ohana`,
      width: item.width,
      height: item.height,
    };
  });
  return { ...collection, items };
});

export const totalWorks = gallery.length;

export const heroSlides = ["termos", "playeras", "tazas"].map((category) => {
  const collection = collections.find((item) => item.id === category)!;
  const [main] = collection.items;
  return { name: collection.label, main };
});

export type Testimonial = { src: string; alt: string; width: number; height: number; caption?: string };
export const testimonials = testimonialsData as Testimonial[];
