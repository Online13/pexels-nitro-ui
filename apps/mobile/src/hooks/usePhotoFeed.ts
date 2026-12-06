import type { Paginated, Photo } from "@nitro-ui-pexel/shared";
import { useEffect, useMemo, useSyncExternalStore } from "react";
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

export interface PhotoFeedStore {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => State;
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
  const store = useMemo(() => createPhotoFeedStore(fetchPage), [fetchPage]);

  useEffect(() => {
    store.start();
    return () => store.stop();
  }, [store]);

  return usePhotoFeedStore(store);
}

export function createPhotoFeedCache(): (fetchPage: FetchPhotoPage) => PhotoFeedStore {
  const stores = new Map<FetchPhotoPage, PhotoFeedStore>();
  return (fetchPage) => {
    let store = stores.get(fetchPage);
    if (!store) {
      store = createPhotoFeedStore(fetchPage);
      stores.set(fetchPage, store);
    }
    return store;
  };
}

export function useCachedPhotoFeed(store: PhotoFeedStore): PhotoFeed {
  useEffect(() => store.start(), [store]);
  return usePhotoFeedStore(store);
}

function usePhotoFeedStore(store: PhotoFeedStore): PhotoFeed {
  const state = useSyncExternalStore(store.subscribe, store.getSnapshot);
  return {
    photos: state.photos,
    status: state.status,
    error: state.error,
    hasMore: state.hasMore,
    showMore: store.showMore,
    retry: store.retry,
  };
}

function createPhotoFeedStore(fetchPage: FetchPhotoPage): PhotoFeedStore {
  let state = initialState;
  let running = false;
  let generation = 0;
  let ahead: Ahead | null = null;
  const listeners = new Set<() => void>();

  function update(change: (current: State) => State) {
    state = change(state);
    for (const listener of listeners) listener();
  }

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

  function load() {
    const run = ++generation;
    ahead = null;
    update(() => initialState);
    fetchPage(1).then(
      (result) => {
        if (running && run === generation) show(result, true);
      },
      (error: unknown) => {
        if (running && run === generation) fail(errorMessage(error), true);
      },
    );
  }

  function fetchAhead(page: number, reveal: boolean) {
    const entry: Ahead = { page, reveal, result: null, error: null };
    ahead = entry;
    fetchPage(page).then(
      (result) => {
        if (!running || ahead !== entry) return;
        preloadImages(result.items.map((photo) => photo.src.medium));
        if (entry.reveal) {
          show(result, false);
        } else {
          entry.result = result;
        }
      },
      (error: unknown) => {
        if (!running || ahead !== entry) return;
        entry.error = errorMessage(error);
        if (entry.reveal) fail(entry.error, false);
      },
    );
  }

  function start() {
    if (running) return;
    running = true;
    load();
  }

  function stop() {
    running = false;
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
      load();
      return;
    }
    if (ahead.error === null) return;
    fetchAhead(ahead.page, true);
    update((current) => ({ ...current, status: "loadingMore", error: null }));
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  return { subscribe, getSnapshot: () => state, start, stop, showMore, retry };
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong.";
}

function appendUnique(photos: readonly Photo[], next: readonly Photo[]): readonly Photo[] {
  const seen = new Set(photos.map((photo) => photo.id));
  return [...photos, ...next.filter((photo) => !seen.has(photo.id))];
}
