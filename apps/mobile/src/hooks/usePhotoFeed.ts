import type { Paginated, Photo } from "@nitro-ui-pexel/shared";
import { useCallback, useEffect, useRef, useState } from "react";

export type FeedStatus = "loading" | "ready" | "loadingMore" | "error" | "loadMoreError";

export type FetchPhotoPage = (page: number) => Promise<Paginated<Photo>>;

export interface PhotoFeed {
  photos: readonly Photo[];
  status: FeedStatus;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
  retry: () => void;
}

interface State {
  photos: readonly Photo[];
  nextPage: number | null;
  status: FeedStatus;
  error: string | null;
}

const initialState: State = { photos: [], nextPage: 1, status: "loading", error: null };

export function usePhotoFeed(fetchPage: FetchPhotoPage): PhotoFeed {
  const [state, setState] = useState(initialState);
  const latestRequest = useRef(0);

  const load = useCallback(
    (page: number) => {
      const request = ++latestRequest.current;
      const firstPage = page === 1;
      setState((current) =>
        firstPage ? initialState : { ...current, status: "loadingMore", error: null },
      );
      fetchPage(page).then(
        (result) => {
          if (request !== latestRequest.current) return;
          setState((current) => ({
            photos: firstPage ? result.items : appendUnique(current.photos, result.items),
            nextPage: result.nextPage,
            status: "ready",
            error: null,
          }));
        },
        (error: unknown) => {
          if (request !== latestRequest.current) return;
          setState((current) => ({
            ...current,
            status: firstPage ? "error" : "loadMoreError",
            error: error instanceof Error ? error.message : "Something went wrong.",
          }));
        },
      );
    },
    [fetchPage],
  );

  useEffect(() => {
    load(1);
    return () => {
      latestRequest.current++;
    };
  }, [load]);

  const { status, nextPage } = state;

  const loadMore = useCallback(() => {
    if (status === "ready" && nextPage !== null) load(nextPage);
  }, [load, status, nextPage]);

  const retry = useCallback(() => {
    if (status === "error") load(1);
    if (status === "loadMoreError" && nextPage !== null) load(nextPage);
  }, [load, status, nextPage]);

  return {
    photos: state.photos,
    status,
    error: state.error,
    hasMore: nextPage !== null,
    loadMore,
    retry,
  };
}

function appendUnique(photos: readonly Photo[], next: readonly Photo[]): readonly Photo[] {
  const seen = new Set(photos.map((photo) => photo.id));
  return [...photos, ...next.filter((photo) => !seen.has(photo.id))];
}
