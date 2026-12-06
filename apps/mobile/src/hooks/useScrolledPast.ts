import type { ScrollEvent } from "nitro-ui-renderer";
import { useCallback, useEffect, useState } from "react";

export function useScrolledPast(threshold: number, enabled: boolean) {
  const [scrolledPast, setScrolledPast] = useState(false);

  const onScroll = useCallback(
    (event: ScrollEvent) => setScrolledPast(event.contentOffset.y > threshold),
    [threshold],
  );

  useEffect(() => {
    if (!enabled) setScrolledPast(false);
  }, [enabled]);

  return [enabled && scrolledPast, onScroll] as const;
}
