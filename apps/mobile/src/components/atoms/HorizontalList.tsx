import { createListDataSource, List, View, type EdgeInsets } from "nitro-ui-renderer";
import { useEffect, useState, type ReactNode } from "react";

type Row<T> = { value: T; last: boolean };

export type HorizontalListProps<T> = {
  items: readonly T[];
  keyOf: (item: T) => string;
  renderItem: (item: T, index: number) => ReactNode;
  height: number;
  gap?: number;
  contentPadding?: Partial<EdgeInsets>;
};

export function HorizontalList<T>({
  items,
  keyOf,
  renderItem,
  height,
  gap = 0,
  contentPadding,
}: HorizontalListProps<T>) {
  const [dataSource] = useState(() => createListDataSource<{ item: Row<T> }>());

  useEffect(() => {
    dataSource.replaceData(
      items.map((value, index) => ({
        key: keyOf(value),
        type: "item",
        data: { value, last: index === items.length - 1 },
      })),
    );
  }, [dataSource, items, keyOf]);

  useEffect(() => () => dataSource.release(), [dataSource]);

  return (
    <List
      horizontal
      dataSource={dataSource}
      showsHorizontalScrollIndicator={false}
      contentPadding={contentPadding}
      layout={{ flex: 0, height }}
      renderers={{
        item: ({ item, index }) => (
          <View layout={{ height, justifyContent: "center", paddingRight: item.data.last ? 0 : gap }}>
            {renderItem(item.data.value, index)}
          </View>
        ),
      }}
    />
  );
}
