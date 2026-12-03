import type { Orientation, Photo, PhotoColor } from "@nitro-ui-pexel/shared";
import { useNavigation, type StackNavigationProp } from "nitro-ui-navigation";
import { View } from "nitro-ui-renderer";
import { useCallback, useState } from "react";
import { ChipGroup } from "../components/molecules/ChipGroup";
import { SearchField } from "../components/molecules/SearchField";
import { SectionLabel } from "../components/molecules/SectionLabel";
import { StateView } from "../components/molecules/StateView";
import { SwatchRow } from "../components/molecules/SwatchRow";
import { MasonryGrid } from "../components/organisms/MasonryGrid";
import { Scaffold } from "../components/templates/Scaffold";
import { colorSwatches, orientationOptions, type OrientationFilter } from "../constants/photoFilters";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { usePhotoFeed } from "../hooks/usePhotoFeed";
import type { Routes } from "../routes";
import { photosApi } from "../services/api";
import { spacing } from "../theme";

const searchDelay = 400;
const perPage = 30;

export function SearchScreen() {
  const navigation = useNavigation<StackNavigationProp<Routes>>();
  const [query, setQuery] = useState("");
  const [orientation, setOrientation] = useState<OrientationFilter>("all");
  const [color, setColor] = useState<PhotoColor | null>(null);
  const debouncedQuery = useDebouncedValue(query.trim(), searchDelay);
  const openPhoto = useCallback(
    (photo: Photo) => navigation.navigate("Detail", { id: String(photo.id) }),
    [navigation],
  );

  return (
    <Scaffold layout={{ paddingBottom: 0, gap: spacing.lg }}>
      <View layout={{ paddingHorizontal: spacing.screen }}>
        <SearchField value={query} onChangeText={setQuery} />
      </View>
      <View layout={{ paddingHorizontal: spacing.screen }}>
        <SectionLabel label="Orientation" />
        <ChipGroup options={orientationOptions} value={orientation} onChange={setOrientation} />
      </View>
      <View>
        <View layout={{ paddingHorizontal: spacing.screen }}>
          <SectionLabel label="Color" value={color ? capitalize(color) : "Any"} />
        </View>
        <SwatchRow swatches={colorSwatches} value={color} onChange={setColor} />
      </View>
      {debouncedQuery ? (
        <SearchResults
          query={debouncedQuery}
          orientation={orientation === "all" ? undefined : orientation}
          color={color ?? undefined}
          onPressPhoto={openPhoto}
        />
      ) : (
        <StateView state="empty" message="Search millions of free photos from Pexels." />
      )}
    </Scaffold>
  );
}

interface SearchResultsProps {
  query: string;
  orientation?: Orientation;
  color?: PhotoColor;
  onPressPhoto: (photo: Photo) => void;
}

function SearchResults({ query, orientation, color, onPressPhoto }: SearchResultsProps) {
  const fetchPage = useCallback(
    (page: number) => photosApi.searchPhotos({ query, orientation, color, page, perPage }),
    [query, orientation, color],
  );
  const feed = usePhotoFeed(fetchPage);

  return (
    <MasonryGrid
      feed={feed}
      onPressPhoto={onPressPhoto}
      emptyMessage={`No photos found for "${query}".`}
    />
  );
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
