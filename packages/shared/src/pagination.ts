export const PER_PAGE_DEFAULT = 15;
export const PER_PAGE_MAX = 80;

export type Paginated<T> = {
  items: T[];
  page: number;
  perPage: number;
  totalResults: number;
  /** Next page number, or null on the last page. */
  nextPage: number | null;
};

export type PageParams = {
  page?: number;
  perPage?: number;
};
