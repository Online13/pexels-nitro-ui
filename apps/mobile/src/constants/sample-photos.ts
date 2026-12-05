import type { Photo } from "@nitro-ui-pexel/shared";
import type { ImageLoader } from "nitro-ui-renderer/hybrids";
import photo40922826 from "../assets/onboarding/photo-40922826@3x.jpg";
import photo29848756 from "../assets/onboarding/photo-29848756@3x.jpg";
import photo37423710 from "../assets/onboarding/photo-37423710@3x.jpg";
import photo20690099 from "../assets/onboarding/photo-20690099@3x.jpg";
import photo35243276 from "../assets/onboarding/photo-35243276@3x.jpg";
import photo40316804 from "../assets/onboarding/photo-40316804@3x.jpg";
import photo41220515 from "../assets/onboarding/photo-41220515@3x.jpg";
import photo40843027 from "../assets/onboarding/photo-40843027@3x.jpg";
import photo35427137 from "../assets/onboarding/photo-35427137@3x.jpg";
import photo33691595 from "../assets/onboarding/photo-33691595@3x.jpg";
import photo40628578 from "../assets/onboarding/photo-40628578@3x.jpg";
import photo39710719 from "../assets/onboarding/photo-39710719@3x.jpg";
import photo39883444 from "../assets/onboarding/photo-39883444@3x.jpg";
import photo27592584 from "../assets/onboarding/photo-27592584@3x.jpg";
import photo40099699 from "../assets/onboarding/photo-40099699@3x.jpg";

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

export interface BundledPhoto extends Photo {
  image: ImageLoader;
}

function bundledPhoto(
  image: ImageLoader,
  id: number,
  width: number,
  height: number,
  avgColor: string,
  name: string,
): BundledPhoto {
  return { ...samplePhoto(id, width, height, avgColor, name), image };
}

export const mosaicPhotos: readonly BundledPhoto[] = [
  bundledPhoto(photo40922826, 40922826, 4480, 6720, "#8B7F67", "Léa Claisse"),
  bundledPhoto(photo29848756, 29848756, 3130, 2075, "#82786E", "Margarita"),
  bundledPhoto(photo37423710, 37423710, 3024, 4032, "#BBB2A3", "Alina Skazka"),
  bundledPhoto(photo20690099, 20690099, 3980, 6108, "#B79683", "Micheile Henderson"),
  bundledPhoto(photo35243276, 35243276, 3024, 4032, "#63594D", "azra melek"),
  bundledPhoto(photo40316804, 40316804, 4779, 7161, "#735845", "Germán Latasa"),
  bundledPhoto(photo41220515, 41220515, 4160, 6240, "#825C4F", "Tito Zzzz"),
  bundledPhoto(photo40843027, 40843027, 8256, 6192, "#A29A8F", "Evan Foat"),
  bundledPhoto(photo35427137, 35427137, 6336, 9184, "#ADA9A8", "Hugo Sykes"),
  bundledPhoto(photo33691595, 33691595, 4480, 6720, "#949279", "josh_ dago__"),
  bundledPhoto(photo40628578, 40628578, 6336, 8448, "#9C8E85", "Ana Secui"),
  bundledPhoto(photo39710719, 39710719, 3024, 4032, "#9B9893", "Büşra İnce"),
];

export const fanPhotos: readonly BundledPhoto[] = [
  bundledPhoto(photo39883444, 39883444, 3895, 4869, "#827263", "Johannes Bek"),
  bundledPhoto(photo27592584, 27592584, 3888, 5184, "#635D4D", "Burcin Sahin"),
  bundledPhoto(photo40099699, 40099699, 3993, 5989, "#B0A091", "Tanita Lupa"),
];
