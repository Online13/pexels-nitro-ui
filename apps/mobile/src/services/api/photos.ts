import type { PageParams, Paginated, Photo, SearchPhotosParams } from "@nitro-ui-pexel/shared";
import { apiClient } from "./client";

export const photosApi = {
  getCurated(params: PageParams = {}): Promise<Paginated<Photo>> {
    return apiClient.get("/photos/curated", params);
  },

  searchPhotos(params: SearchPhotosParams): Promise<Paginated<Photo>> {
    return apiClient.get("/photos/search", params);
  },

  getPhoto(id: number): Promise<Photo> {
    return apiClient.get(`/photos/${id}`);
  },

  getSimilarPhotos(id: number, params: PageParams = {}): Promise<Paginated<Photo>> {
    return apiClient.get(`/photos/${id}/similar`, params);
  },
};
