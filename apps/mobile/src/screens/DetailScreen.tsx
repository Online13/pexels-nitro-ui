import type { Photo } from "@nitro-ui-pexel/shared";
import { ShareSheet } from "app-photoactions";
import { useNavigation, useRoute, type StackNavigationProp } from "nitro-ui-navigation";
import { View } from "nitro-ui-renderer";
import { useCallback, useMemo } from "react";
import { icons } from "../assets/icons";
import { IconButton } from "../components/atoms/IconButton";
import { Spinner } from "../components/atoms/Spinner";
import { AppBar, AppBarAction, AppBarBackButton } from "../components/molecules/AppBar";
import { StateView } from "../components/molecules/StateView";
import { MasonryGrid } from "../components/organisms/MasonryGrid";
import { PhotoDetails } from "../components/organisms/PhotoDetails";
import { Scaffold } from "../components/templates/Scaffold";
import { usePhoto } from "../hooks/usePhoto";
import { usePhotoDownload } from "../hooks/usePhotoDownload";
import { usePhotoFeed } from "../hooks/usePhotoFeed";
import { useRootWidth } from "../hooks/useRootWidth";
import type { Routes } from "../routes";
import { photosApi } from "../services/api";

export function DetailScreen() {
  const navigation = useNavigation<StackNavigationProp<Routes>>();
  const { id } = useRoute().params as Routes["Detail"];
  const photoId = Number(id);
  const width = useRootWidth();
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
        />
      ) : null,
    [photo, width, downloadStatus, downloadError, download],
  );

  return (
    <Scaffold layout={{ paddingBottom: 0 }}>
      <AppBar>
        <AppBarBackButton />
        <AppBarAction>
          <IconButton icon={icons.share} onPress={share} disabled={!photo} />
        </AppBarAction>
      </AppBar>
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
    </Scaffold>
  );
}
