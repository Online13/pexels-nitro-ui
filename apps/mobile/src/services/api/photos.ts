import type { PageParams, Paginated, Photo, SearchPhotosParams } from "@nitro-ui-pexel/shared";
import { apiClient } from "./client";
import { getCachedPhoto, rememberPhotos } from "./photo-cache";

function rememberPage(page: Paginated<Photo>): Paginated<Photo> {
  rememberPhotos(page.items);
  return page;
}

export const photosApi = {
  getCurated(params: PageParams = {}): Promise<Paginated<Photo>> {
    return apiClient.get<Paginated<Photo>>("/photos/curated", params).then(rememberPage);
  },

  searchPhotos(params: SearchPhotosParams): Promise<Paginated<Photo>> {
    return apiClient.get<Paginated<Photo>>("/photos/search", params).then(rememberPage);
  },

  getPhoto(id: number): Promise<Photo> {
    return apiClient.get<Photo>(`/photos/${id}`).then((photo) => {
      rememberPhotos([photo]);
      return photo;
    });
  },

  getSimilarPhotos(id: number, params: PageParams = {}): Promise<Paginated<Photo>> {
    return apiClient.get<Paginated<Photo>>(`/photos/${id}/similar`, params).then(rememberPage);
  },

  getCachedPhoto,
};
