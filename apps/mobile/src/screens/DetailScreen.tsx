import type { Photo } from "@nitro-ui-pexel/shared";
import { ShareSheet } from "app-photoactions";
import { useNavigation, useRoute, type StackNavigationProp } from "nitro-ui-navigation";
import { useSafeAreaInsets, View, type ViewRef } from "nitro-ui-renderer";
import { useCallback, useMemo, useRef } from "react";
import { icons } from "../assets/icons";
import { IconButton } from "../components/atoms/IconButton";
import { Spinner } from "../components/atoms/Spinner";
import { StateView } from "../components/molecules/StateView";
import { MasonryGrid } from "../components/organisms/MasonryGrid";
import { PhotoDetails } from "../components/organisms/PhotoDetails";
import { Scaffold } from "../components/templates/Scaffold";
import { usePhoto } from "../hooks/usePhoto";
import { usePhotoDownload } from "../hooks/usePhotoDownload";
import { usePhotoFeed } from "../hooks/usePhotoFeed";
import { useRootWidth } from "../hooks/useRootWidth";
import { useScrolledPast } from "../hooks/useScrolledPast";
import { isLightColor } from "../lib/color/isLightColor";
import { StatusBar } from "../lib/status-bar/StatusBar";
import type { Routes } from "../routes";
import { photosApi } from "../services/api";
import { brand, spacing, useTheme } from "../theme";

export function DetailScreen() {
  const navigation = useNavigation<StackNavigationProp<Routes>>();
  const { id } = useRoute().params as Routes["Detail"];
  const photoId = Number(id);
  const width = useRootWidth();
  const { top } = useSafeAreaInsets();
  const theme = useTheme();
  const content = useRef<ViewRef>(null);
  const { photo, status, error, retry } = usePhoto(photoId);
  const { status: downloadStatus, error: downloadError, download } = usePhotoDownload();

  const fetchSimilar = useCallback(
    (page: number) => photosApi.getSimilarPhotos(photoId, { page, perPage: 30 }),
    [photoId],
  );
  const feed = usePhotoFeed(fetchSimilar);

  const openPhoto = useCallback(
    (similar: Photo) => navigation.push("Detail", { id: String(similar.id) }),
    [navigation],
  );

  const share = useCallback(() => {
    if (photo) void ShareSheet.shareURL(photo.url);
  }, [photo]);

  const header = useMemo(
    () =>
      photo ? (
        <PhotoDetails
          photo={photo}
          width={width}
          downloadStatus={downloadStatus}
          downloadError={downloadError}
          onDownload={() => download(photo.src.original)}
          onShare={share}
        />
      ) : null,
    [photo, width, downloadStatus, downloadError, download, share],
  );

  const photoHeight = photo ? (width * photo.height) / photo.width : 0;
  const scrolledPastPhoto = useScrolledPast(content, photoHeight - top, header !== null);
  const statusBarStyle =
    photo && !scrolledPastPhoto ? (isLightColor(photo.avgColor) ? "dark" : "light") : undefined;

  return (
    <Scaffold layout={{ paddingTop: 0, paddingBottom: 0 }}>
      <StatusBar style={statusBarStyle} />
      <View ref={content} layout={{ flex: 1 }}>
        {status === "loading" ? (
          <View layout={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Spinner />
          </View>
        ) : null}
        {status === "error" ? (
          <StateView state="error" message={error ?? "Something went wrong."} onRetry={retry} />
        ) : null}
        {header ? (
          <MasonryGrid
            feed={feed}
            onPressPhoto={openPhoto}
            header={header}
            emptyMessage="No similar photos found."
          />
        ) : null}
      </View>
      {scrolledPastPhoto ? (
        <View
          style={{ background: theme.background }}
          layout={{ position: "absolute", top: 0, left: 0, right: 0, height: top }}
        />
      ) : null}
      <View layout={{ position: "absolute", top: top + spacing.xs, left: spacing.md }}>
        <IconButton
          icon={icons.back}
          color={theme.onPhoto}
          background={brand.photoScrim}
          onPress={() => navigation.goBack()}
        />
      </View>
    </Scaffold>
  );
}
