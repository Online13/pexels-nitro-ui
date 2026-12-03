import type { Photo } from "@nitro-ui-pexel/shared";
import { useNavigation, type StackNavigationProp } from "nitro-ui-navigation";
import { MasonryGrid } from "../components/organisms/MasonryGrid";
import { Scaffold } from "../components/templates/Scaffold";
import { usePhotoFeed } from "../hooks/usePhotoFeed";
import type { Routes } from "../routes";
import { photosApi } from "../services/api";

const fetchCurated = (page: number) => photosApi.getCurated({ page, perPage: 30 });

export function HomeScreen() {
  const navigation = useNavigation<StackNavigationProp<Routes>>();
  const feed = usePhotoFeed(fetchCurated);
  const openPhoto = (photo: Photo) => navigation.navigate("Detail", { id: String(photo.id) });

  return (
    <Scaffold layout={{ paddingBottom: 0 }}>
      <MasonryGrid feed={feed} onPressPhoto={openPhoto} />
    </Scaffold>
  );
}
