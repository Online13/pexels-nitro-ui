import type { Paginated, Photo } from "@nitro-ui-pexel/shared";
import { useCallback, useEffect, useRef, useState } from "react";
import { preloadImages } from "../services/images/image-cache";

export type FeedStatus = "loading" | "ready" | "loadingMore" | "error" | "loadMoreError";

export type FetchPhotoPage = (page: number) => Promise<Paginated<Photo>>;

export interface PhotoFeed {
  photos: readonly Photo[];
  status: FeedStatus;
  error: string | null;
  hasMore: boolean;
  showMore: () => void;
  retry: () => void;
}

interface State {
  photos: readonly Photo[];
  hasMore: boolean;
  status: FeedStatus;
  error: string | null;
}

type Update = (update: (current: State) => State) => void;

interface FeedController {
  start: () => void;
  stop: () => void;
  showMore: () => void;
  retry: () => void;
}

interface Ahead {
  page: number;
  reveal: boolean;
  result: Paginated<Photo> | null;
  error: string | null;
}

const initialState: State = { photos: [], hasMore: true, status: "loading", error: null };

export function usePhotoFeed(fetchPage: FetchPhotoPage): PhotoFeed {
  const [state, setState] = useState(initialState);
  const controller = useRef<FeedController | null>(null);

  useEffect(() => {
    const feed = createFeedController(fetchPage, setState);
    controller.current = feed;
    feed.start();
    return () => feed.stop();
  }, [fetchPage]);

  const showMore = useCallback(() => controller.current?.showMore(), []);
  const retry = useCallback(() => controller.current?.retry(), []);

  return {
    photos: state.photos,
    status: state.status,
    error: state.error,
    hasMore: state.hasMore,
    showMore,
    retry,
  };
}

function createFeedController(fetchPage: FetchPhotoPage, update: Update): FeedController {
  let active = true;
  let ahead: Ahead | null = null;

  function show(result: Paginated<Photo>, first: boolean) {
    ahead = null;
    update((current) => ({
      photos: first ? result.items : appendUnique(current.photos, result.items),
      hasMore: result.nextPage !== null,
      status: "ready",
      error: null,
    }));
    if (result.nextPage !== null) fetchAhead(result.nextPage, false);
  }

  function fail(message: string, first: boolean) {
    update((current) => ({ ...current, status: first ? "error" : "loadMoreError", error: message }));
  }

  function start() {
    ahead = null;
    update(() => initialState);
    fetchPage(1).then(
      (result) => {
        if (active) show(result, true);
      },
      (error: unknown) => {
        if (active) fail(errorMessage(error), true);
      },
    );
  }

  function fetchAhead(page: number, reveal: boolean) {
    const entry: Ahead = { page, reveal, result: null, error: null };
    ahead = entry;
    fetchPage(page).then(
      (result) => {
        if (!active || ahead !== entry) return;
        preloadImages(result.items.map((photo) => photo.src.medium));
        if (entry.reveal) {
          show(result, false);
        } else {
          entry.result = result;
        }
      },
      (error: unknown) => {
        if (!active || ahead !== entry) return;
        entry.error = errorMessage(error);
        if (entry.reveal) fail(entry.error, false);
      },
    );
  }

  function showMore() {
    if (!ahead || ahead.reveal) return;
    if (ahead.result) {
      show(ahead.result, false);
      return;
    }
    if (ahead.error) {
      fail(ahead.error, false);
      return;
    }
    ahead.reveal = true;
    update((current) => ({ ...current, status: "loadingMore", error: null }));
  }

  function retry() {
    if (!ahead) {
      start();
      return;
    }
    if (ahead.error === null) return;
    fetchAhead(ahead.page, true);
    update((current) => ({ ...current, status: "loadingMore", error: null }));
  }

  function stop() {
    active = false;
  }

  return { start, stop, showMore, retry };
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong.";
}

function appendUnique(photos: readonly Photo[], next: readonly Photo[]): readonly Photo[] {
  const seen = new Set(photos.map((photo) => photo.id));
  return [...photos, ...next.filter((photo) => !seen.has(photo.id))];
}
