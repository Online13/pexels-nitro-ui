import { useRootContext } from "nitro-ui-renderer";
import { useMemo, useSyncExternalStore } from "react";

export function useRootWidth(): number {
  const controller = useRootContext();
  const store = useMemo(
    () => ({
      getSnapshot: () => controller.view.getFrame().width,
      subscribe: (onChange: () => void) => controller.addOnSizeChangedListener(onChange).remove,
    }),
    [controller],
  );
  return useSyncExternalStore(store.subscribe, store.getSnapshot);
}
