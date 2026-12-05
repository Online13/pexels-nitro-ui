import type { Orientation, Photo, PhotoColor } from "@nitro-ui-pexel/shared";
import { useNavigation, type StackNavigationProp } from "nitro-ui-navigation";
import { View, type ViewRef } from "nitro-ui-renderer";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChipGroup } from "../components/molecules/ChipGroup";
import { SearchField, type SearchFieldHandle } from "../components/molecules/SearchField";
import { SectionLabel } from "../components/molecules/SectionLabel";
import { StateView } from "../components/molecules/StateView";
import { SwatchRow } from "../components/molecules/SwatchRow";
import { MasonryGrid } from "../components/organisms/MasonryGrid";
import { Scaffold } from "../components/templates/Scaffold";
import { colorSwatches, orientationOptions, type OrientationFilter } from "../constants/photo-filters";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { usePhotoFeed } from "../hooks/usePhotoFeed";
import { useScrolledPast } from "../hooks/useScrolledPast";
import type { Routes } from "../Routes";
import { photosApi } from "../services/api";
import { spacing } from "../theme";

const searchDelay = 400;
const perPage = 30;
const keyboardDismissOffset = 24;

export function SearchScreen() {
  const navigation = useNavigation<StackNavigationProp<Routes>>();
  const [query, setQuery] = useState("");
  const [orientation, setOrientation] = useState<OrientationFilter>("all");
  const [color, setColor] = useState<PhotoColor | null>(null);
  const debouncedQuery = useDebouncedValue(query.trim(), searchDelay);
  const field = useRef<SearchFieldHandle>(null);
  const results = useRef<ViewRef>(null);
  const resultsScrolled = useScrolledPast(results, keyboardDismissOffset, debouncedQuery !== "");

  const dismissKeyboard = useCallback(() => field.current?.blur(), []);

  useEffect(() => {
    if (resultsScrolled) dismissKeyboard();
  }, [resultsScrolled, dismissKeyboard]);

  const openPhoto = useCallback(
    (photo: Photo) => {
      dismissKeyboard();
      navigation.navigate("Detail", { id: String(photo.id) });
    },
    [navigation, dismissKeyboard],
  );
  const changeOrientation = useCallback(
    (value: OrientationFilter) => {
      dismissKeyboard();
      setOrientation(value);
    },
    [dismissKeyboard],
  );
  const changeColor = useCallback(
    (value: PhotoColor | null) => {
      dismissKeyboard();
      setColor(value);
    },
    [dismissKeyboard],
  );

  return (
    <Scaffold layout={{ paddingBottom: 0, gap: spacing.lg }}>
      <View layout={{ paddingHorizontal: spacing.screen }}>
        <SearchField ref={field} value={query} onChangeText={setQuery} />
      </View>
      <View layout={{ paddingHorizontal: spacing.screen }}>
        <SectionLabel label="Orientation" />
        <ChipGroup options={orientationOptions} value={orientation} onChange={changeOrientation} />
      </View>
      <View>
        <View layout={{ paddingHorizontal: spacing.screen }}>
          <SectionLabel label="Color" value={color ? capitalize(color) : "Any"} />
        </View>
        <SwatchRow swatches={colorSwatches} value={color} onChange={changeColor} />
      </View>
      <View ref={results} layout={{ flex: 1 }}>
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
      </View>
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
