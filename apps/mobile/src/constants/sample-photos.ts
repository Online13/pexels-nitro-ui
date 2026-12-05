import type { Photo } from "@nitro-ui-pexel/shared";

export function samplePhoto(
  id: number,
  width: number,
  height: number,
  avgColor: string,
  name: string,
): Photo {
  const base = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;
  const sized = (query: string) => `${base}?auto=compress&cs=tinysrgb&${query}`;
  return {
    id,
    width,
    height,
    url: `https://www.pexels.com/photo/${id}/`,
    alt: "Sample photo",
    avgColor,
    photographer: { id, name, url: "https://www.pexels.com" },
    src: {
      original: base,
      large2x: sized("dpr=2&h=650&w=940"),
      large: sized("h=650&w=940"),
      medium: sized("h=350"),
      small: sized("h=130"),
      portrait: sized("fit=crop&h=1200&w=800"),
      landscape: sized("fit=crop&h=627&w=1200"),
      tiny: sized("dpr=1&fit=crop&h=200&w=280"),
    },
  };
}

export const mosaicPhotos: readonly Photo[] = [
  samplePhoto(40922826, 4480, 6720, "#8B7F67", "Léa Claisse"),
  samplePhoto(29848756, 3130, 2075, "#82786E", "Margarita"),
  samplePhoto(37423710, 3024, 4032, "#BBB2A3", "Alina Skazka"),
  samplePhoto(20690099, 3980, 6108, "#B79683", "Micheile Henderson"),
  samplePhoto(35243276, 3024, 4032, "#63594D", "azra melek"),
  samplePhoto(40316804, 4779, 7161, "#735845", "Germán Latasa"),
  samplePhoto(41220515, 4160, 6240, "#825C4F", "Tito Zzzz"),
  samplePhoto(40843027, 8256, 6192, "#A29A8F", "Evan Foat"),
  samplePhoto(35427137, 6336, 9184, "#ADA9A8", "Hugo Sykes"),
  samplePhoto(33691595, 4480, 6720, "#949279", "josh_ dago__"),
  samplePhoto(40628578, 6336, 8448, "#9C8E85", "Ana Secui"),
  samplePhoto(39710719, 3024, 4032, "#9B9893", "Büşra İnce"),
];

export const fanPhotos: readonly Photo[] = [
  samplePhoto(39883444, 3895, 4869, "#827263", "Johannes Bek"),
  samplePhoto(27592584, 3888, 5184, "#635D4D", "Burcin Sahin"),
  samplePhoto(40099699, 3993, 5989, "#B0A091", "Tanita Lupa"),
];
