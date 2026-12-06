import type { Photo } from "@nitro-ui-pexel/shared";
import {
  createListDataSource,
  List,
  View,
  type ListItem,
  type ListRenderers,
  type ScrollEvent,
} from "nitro-ui-renderer";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { FeedStatus, PhotoFeed } from "../../hooks/usePhotoFeed";
import { useRootWidth } from "../../hooks/useRootWidth";
import { spacing } from "../../theme";
import { Button } from "../atoms/Button";
import { Spinner } from "../atoms/Spinner";
import { PhotoGridSkeleton } from "../molecules/PhotoGridSkeleton";
import { PhotoTile } from "../molecules/PhotoTile";
import { StateView } from "../molecules/StateView";

const gap = spacing.md;
const minBlockTiles = 4;
const maxBlockTiles = 10;
const balanceTolerance = 0.25;
const footerHeight = 88;
const statusHeight = 420;
const revealDistance = 2400;

interface Tile {
  photo: Photo;
  height: number;
}

type Columns = [Tile[], Tile[]];

interface Block {
  columns: Columns;
  columnWidth: number;
  height: number;
  signature: string;
}

interface BlockItem extends Block {
  trigger: boolean;
}

interface Footer {
  status: FeedStatus;
  hasMore: boolean;
  count: number;
}

interface Status {
  status: FeedStatus;
  error: string | null;
  emptyMessage: string;
}

type Rows = { header: ReactNode; status: Status; block: BlockItem; footer: Footer };

interface Props {
  feed: PhotoFeed;
  onPressPhoto: (photo: Photo) => void;
  emptyMessage?: string;
  header?: ReactNode;
  onScroll?: (event: ScrollEvent) => void;
}

export function MasonryGrid({
  feed,
  onPressPhoto,
  emptyMessage = "No photos found.",
  header,
  onScroll,
}: Props) {
  const width = useRootWidth();
  const columnWidth = (width - spacing.screen * 2 - gap) / 2;
  const handlers = useRef({ feed, onPressPhoto });
  handlers.current = { feed, onPressPhoto };

  const [dataSource] = useState(() =>
    createListDataSource<Rows>({
      isContentEqualByType: {
        header: (previous, next) => previous.data === next.data,
        status: (previous, next) =>
          previous.data.status === next.data.status &&
          previous.data.error === next.data.error &&
          previous.data.emptyMessage === next.data.emptyMessage,
        block: (previous, next) =>
          previous.data.signature === next.data.signature &&
          previous.data.trigger === next.data.trigger,
        footer: (previous, next) =>
          previous.data.status === next.data.status &&
          previous.data.hasMore === next.data.hasMore &&
          previous.data.count === next.data.count,
      },
    }),
  );

  const blocks = useMemo(
    () => (columnWidth > 0 ? layoutBlocks(feed.photos, columnWidth) : []),
    [feed.photos, columnWidth],
  );

  const hasHeader = header !== undefined;
  const placeholder =
    feed.status === "loading" ||
    feed.status === "error" ||
    columnWidth <= 0 ||
    feed.photos.length === 0;

  useEffect(() => {
    const rows: ListItem<Rows>[] = [];
    if (hasHeader) {
      rows.push({ key: "header", type: "header", data: header });
    }
    if (placeholder) {
      if (hasHeader) {
        rows.push({
          key: "status",
          type: "status",
          data: {
            status: columnWidth <= 0 ? "loading" : feed.status,
            error: feed.error,
            emptyMessage,
          },
          height: statusHeight,
        });
      }
    } else {
      const trigger = revealIndex(blocks);
      blocks.forEach((block, index) => {
        rows.push({
          key: String(block.columns[0][0].photo.id),
          type: "block",
          data: { ...block, trigger: index === trigger },
          height: block.height + gap,
        });
      });
      rows.push({
        key: "footer",
        type: "footer",
        data: { status: feed.status, hasMore: feed.hasMore, count: feed.photos.length },
        height: footerHeight,
      });
    }
    dataSource.replaceData(rows);
  }, [
    dataSource,
    blocks,
    hasHeader,
    header,
    placeholder,
    columnWidth,
    emptyMessage,
    feed.status,
    feed.error,
    feed.hasMore,
    feed.photos.length,
  ]);

  useEffect(() => () => dataSource.release(), [dataSource]);

  const renderers = useMemo<ListRenderers<Rows>>(() => {
    const press = (photo: Photo) => handlers.current.onPressPhoto(photo);
    const showMore = () => handlers.current.feed.showMore();
    const retry = () => handlers.current.feed.retry();
    return {
      header: ({ item }) => item.data,
      status: ({ item }) => <StatusRow status={item.data} onRetry={retry} />,
      block: ({ item }) => <BlockRow block={item.data} onPress={press} onReveal={showMore} />,
      footer: ({ item }) => <GridFooter footer={item.data} onEndReached={showMore} onRetry={retry} />,
    };
  }, []);

  if (hasHeader) {
    return (
      <List
        dataSource={dataSource}
        renderers={renderers}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
      />
    );
  }

  if (feed.status === "loading" || columnWidth <= 0) {
    return <PhotoGridSkeleton />;
  }

  if (feed.status === "error") {
    return (
      <StateView
        state="error"
        message={feed.error ?? "Something went wrong."}
        onRetry={feed.retry}
      />
    );
  }

  if (feed.photos.length === 0) {
    return <StateView state="empty" message={emptyMessage} />;
  }

  return (
    <List
        dataSource={dataSource}
        renderers={renderers}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
      />
  );
}

function StatusRow({ status, onRetry }: { status: Status; onRetry: () => void }) {
  if (status.status === "loading") {
    return (
      <View layout={{ height: statusHeight }}>
        <PhotoGridSkeleton />
      </View>
    );
  }
  return (
    <View layout={{ height: statusHeight }}>
      {status.status === "error" ? (
        <StateView
          state="error"
          message={status.error ?? "Something went wrong."}
          onRetry={onRetry}
        />
      ) : (
        <StateView state="empty" message={status.emptyMessage} />
      )}
    </View>
  );
}

interface BlockRowProps {
  block: BlockItem;
  onPress: (photo: Photo) => void;
  onReveal: () => void;
}

function BlockRow({ block, onPress, onReveal }: BlockRowProps) {
  const firstPhotoId = block.columns[0][0].photo.id;

  useEffect(() => {
    if (block.trigger) onReveal();
  }, [block.trigger, firstPhotoId, onReveal]);

  return (
    <View layout={{ flexDirection: "row", gap, paddingBottom: gap, paddingHorizontal: spacing.screen }}>
      {block.columns.map((tiles, column) => (
        <View key={column} layout={{ width: block.columnWidth, gap }}>
          {tiles.map((tile, index) => (
            <PhotoTile
              key={index}
              photo={tile.photo}
              width={block.columnWidth}
              height={tile.height}
              onPress={onPress}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

interface FooterProps {
  footer: Footer;
  onEndReached: () => void;
  onRetry: () => void;
}

function GridFooter({ footer, onEndReached, onRetry }: FooterProps) {
  const { status, hasMore, count } = footer;

  useEffect(() => {
    if (status === "ready" && hasMore) onEndReached();
  }, [status, hasMore, count, onEndReached]);

  return (
    <View layout={{ height: footerHeight, alignItems: "center", justifyContent: "center" }}>
      {status === "loadingMore" ? <Spinner /> : null}
      {status === "loadMoreError" ? <Button title="Retry" variant="secondary" onPress={onRetry} /> : null}
    </View>
  );
}

function revealIndex(blocks: readonly Block[]): number {
  let distance = 0;
  for (let index = blocks.length - 1; index > 0; index--) {
    distance += blocks[index].height + gap;
    if (distance >= revealDistance) return index;
  }
  return 0;
}

function layoutBlocks(photos: readonly Photo[], columnWidth: number): Block[] {
  const blocks: Block[] = [];
  let columns: Columns = [[], []];
  let count = 0;

  for (const photo of photos) {
    const shortest = columnHeight(columns[0]) <= columnHeight(columns[1]) ? columns[0] : columns[1];
    shortest.push({ photo, height: (columnWidth * photo.height) / photo.width });
    count++;
    const difference = Math.abs(columnHeight(columns[0]) - columnHeight(columns[1]));
    const balanced = count >= minBlockTiles && difference <= columnWidth * balanceTolerance;
    if (balanced || count >= maxBlockTiles) {
      blocks.push(createBlock(balance(columns), columnWidth, true));
      columns = [[], []];
      count = 0;
    }
  }

  if (count > 0) {
    blocks.push(createBlock(columns, columnWidth, false));
  }
  return blocks;
}

function balance(columns: Columns): Columns {
  const target = (columnHeight(columns[0]) + columnHeight(columns[1])) / 2;
  const fit = (tiles: Tile[]) => {
    const gaps = gap * (tiles.length - 1);
    const scale = (target - gaps) / (columnHeight(tiles) - gaps);
    return tiles.map((tile) => ({ photo: tile.photo, height: tile.height * scale }));
  };
  return [fit(columns[0]), fit(columns[1])];
}

function createBlock(columns: Columns, columnWidth: number, closed: boolean): Block {
  const count = columns[0].length + columns[1].length;
  return {
    columns,
    columnWidth,
    height: Math.max(columnHeight(columns[0]), columnHeight(columns[1])),
    signature: `${columnWidth}:${count}:${closed}`,
  };
}

function columnHeight(tiles: readonly Tile[]): number {
  if (tiles.length === 0) return 0;
  return tiles.reduce((sum, tile) => sum + tile.height, 0) + gap * (tiles.length - 1);
}
