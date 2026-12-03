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

export function usePhoto(id: number): PhotoResource {
  const [state, setState] = useState(initialState);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState(initialState);
    photosApi.getPhoto(id).then(
      (photo) => {
        if (!active) return;
        setState({ photo, status: "ready", error: null });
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
