import { ScrollObserver } from "app-scrollobserver";
import type { ViewRef } from "nitro-ui-renderer";
import { useEffect, useState, type RefObject } from "react";

export function useScrolledPast(
  container: RefObject<ViewRef | null>,
  threshold: number,
  enabled: boolean,
): boolean {
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    const view = container.current;
    if (!enabled || !view) return;
    const observer = new ScrollObserver();
    observer.observe(view, threshold, setScrolledPast);
    return () => {
      observer.stop();
      setScrolledPast(false);
    };
  }, [container, threshold, enabled]);

  return scrolledPast;
}
