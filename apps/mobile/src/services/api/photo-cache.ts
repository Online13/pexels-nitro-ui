import type { Photo } from "@nitro-ui-pexel/shared";

const capacity = 300;
const photos = new Map<number, Photo>();

export function rememberPhotos(items: readonly Photo[]): void {
  for (const photo of items) {
    photos.delete(photo.id);
    photos.set(photo.id, photo);
  }
  for (const id of photos.keys()) {
    if (photos.size <= capacity) break;
    photos.delete(id);
  }
}

export function getCachedPhoto(id: number): Photo | undefined {
  return photos.get(id);
}
