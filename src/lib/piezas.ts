// Mallas, refacciones y usos: orden, ruta y etiqueta desde un solo lugar.
import { getCollection, type CollectionEntry } from "astro:content";

export type Pieza = CollectionEntry<"piezas">["data"];
export type GrupoPieza = Pieza["grupo"];

export const GRUPOS: Record<GrupoPieza, { base: string; padre: { label: string; href: string }; insignia: string }> = {
  mallas: { base: "/mosquiteros/malla-mosquitera/", padre: { label: "Malla mosquitera", href: "/mosquiteros/malla-mosquitera/" }, insignia: "Malla por metro" },
  refacciones: { base: "/mosquiteros/accesorios/", padre: { label: "Accesorios y refacciones", href: "/mosquiteros/accesorios/" }, insignia: "Refacción" },
  usos: { base: "/mosquiteros/", padre: { label: "Mosquiteros", href: "/mosquiteros/" }, insignia: "Mosquiteros por uso" },
};

export const PRECIO_COTIZACION = "Precio por cotización";

export const hrefPieza = (p: Pick<Pieza, "grupo" | "slug">) => `${GRUPOS[p.grupo].base}${p.slug}/`;

export async function piezas(grupo?: GrupoPieza): Promise<Pieza[]> {
  return (await getCollection("piezas"))
    .map((e) => e.data)
    .filter((p) => !grupo || p.grupo === grupo)
    .sort((a, b) => a.order - b.order);
}
