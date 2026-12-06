import type { Photo } from "@nitro-ui-pexel/shared";
import { useNavigation, type StackNavigationProp } from "nitro-ui-navigation";
import { View } from "nitro-ui-renderer";
import { useState } from "react";
import { Link } from "../components/atoms/Link";
import { Text } from "../components/atoms/Text";
import { MasonryGrid } from "../components/organisms/MasonryGrid";
import { Tabs, type TabOption } from "../components/organisms/Tabs";
import { Scaffold } from "../components/templates/Scaffold";
import {
  createPhotoFeedCache,
  useCachedPhotoFeed,
  type FetchPhotoPage,
} from "../hooks/usePhotoFeed";
import type { Routes } from "../Routes";
import { photosApi } from "../services/api";
import { spacing } from "../theme";
import {
  AppBar,
  AppBarAction,
  AppBarTitle,
} from "../components/molecules/AppBar";
import { IconButton } from "../components/atoms/IconButton";
import { icons } from "../assets/icons";

type Category = "curated" | "nature" | "architecture" | "people";

const perPage = 30;

const categories: readonly TabOption<Category>[] = [
  { value: "curated", label: "Curated" },
  { value: "nature", label: "Nature" },
  { value: "architecture", label: "Architecture" },
  { value: "people", label: "People" },
];

const searchCategory =
  (query: string): FetchPhotoPage =>
  (page) =>
    photosApi.searchPhotos({ query, page, perPage });

const fetchers: Record<Category, FetchPhotoPage> = {
  curated: (page) => photosApi.getCurated({ page, perPage }),
  nature: searchCategory("nature"),
  architecture: searchCategory("architecture"),
  people: searchCategory("people"),
};

const categoryFeeds = createPhotoFeedCache();

export function HomeScreen() {
  const navigation = useNavigation<StackNavigationProp<Routes>>();
  const [category, setCategory] = useState<Category>("curated");
  const feed = useCachedPhotoFeed(categoryFeeds(fetchers[category]));
  const openPhoto = (photo: Photo) =>
    navigation.navigate("Detail", { id: String(photo.id) });

  return (
    <Scaffold layout={{ paddingBottom: 0 }}>
      <AppBar>
        <IconButton
          icon={icons.search}
          onPress={() => navigation.navigate("Search")}
        />
        <AppBarTitle centered>nitro pexel</AppBarTitle>
        <AppBarAction>
          <IconButton
            icon={icons.info}
            onPress={() => navigation.navigate("About")}
          />
        </AppBarAction>
      </AppBar>
      <View
        layout={{ paddingHorizontal: spacing.screen, paddingTop: spacing.md }}
      >
        <Tabs
          options={categories}
          value={category}
          onChange={setCategory}
          inset={0}
        />
      </View>
      <View layout={{ flex: 1, paddingTop: spacing.md }}>
        <MasonryGrid key={category} feed={feed} onPressPhoto={openPhoto} />
      </View>
    </Scaffold>
  );
}

function PexelsCredit() {
  return (
    <View layout={{ alignItems: "flex-end" }}>
      <Text variant="secondary">Photos provided</Text>
      <View layout={{ flexDirection: "row", alignItems: "baseline" }}>
        <Text variant="secondary">by </Text>
        <Link url="https://www.pexels.com" variant="secondary">
          Pexels
        </Link>
      </View>
    </View>
  );
}
