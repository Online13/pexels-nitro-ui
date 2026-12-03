import { PhotoLibrary } from "app-photoactions";
import { useCallback, useEffect, useRef, useState } from "react";

export type DownloadStatus = "idle" | "saving" | "saved" | "error";

export interface PhotoDownload {
  status: DownloadStatus;
  error: string | null;
  download: (url: string) => void;
}

export function usePhotoDownload(): PhotoDownload {
  const [status, setStatus] = useState<DownloadStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const download = useCallback((url: string) => {
    setStatus("saving");
    setError(null);
    PhotoLibrary.saveImage(url).then(
      () => {
        if (mounted.current) setStatus("saved");
      },
      (reason: unknown) => {
        if (!mounted.current) return;
        setStatus("error");
        setError(reason instanceof Error ? reason.message : "The photo could not be saved.");
      },
    );
  }, []);

  return { status, error, download };
}
