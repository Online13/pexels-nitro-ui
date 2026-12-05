import type { Photo } from "@nitro-ui-pexel/shared";
import { useCallback, useEffect, useState } from "react";
import { photosApi } from "../services/api";

export type PhotoStatus = "loading" | "ready" | "error";

interface State {
  photo: Photo | null;
  status: PhotoStatus;
  error: string | null;
}

export interface PhotoResource extends State {
  retry: () => void;
}

const initialState: State = { photo: null, status: "loading", error: null };

function readyState(photo: Photo): State {
  return { photo, status: "ready", error: null };
}

function cachedState(id: number): State {
  const photo = photosApi.getCachedPhoto(id);
  return photo ? readyState(photo) : initialState;
}

export function usePhoto(id: number): PhotoResource {
  const [state, setState] = useState(() => cachedState(id));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const cached = photosApi.getCachedPhoto(id);
    if (cached) {
      setState((current) => (current.photo === cached ? current : readyState(cached)));
      return;
    }
    let active = true;
    setState(initialState);
    photosApi.getPhoto(id).then(
      (photo) => {
        if (!active) return;
        setState(readyState(photo));
      },
      (error: unknown) => {
        if (!active) return;
        setState({
          photo: null,
          status: "error",
          error: error instanceof Error ? error.message : "Something went wrong.",
        });
      },
    );
    return () => {
      active = false;
    };
  }, [id, attempt]);

  const retry = useCallback(() => setAttempt((current) => current + 1), []);

  return { ...state, retry };
}
