import type { Photo } from "@nitro-ui-pexel/shared";
import { Linking } from "nitro-ui-core";
import { View } from "nitro-ui-renderer";
import { icons } from "../../assets/icons";
import type { DownloadStatus } from "../../hooks/usePhotoDownload";
import { spacing } from "../../theme";
import { Avatar } from "../atoms/Avatar";
import { Button } from "../atoms/Button";
import { ColorDot } from "../atoms/ColorDot";
import { IconButton } from "../atoms/IconButton";
import { Link } from "../atoms/Link";
import { Text } from "../atoms/Text";
import { Title } from "../atoms/Title";
import { PhotoTile } from "../molecules/PhotoTile";

const downloadTitles: Record<DownloadStatus, string> = {
  idle: "Download",
  saving: "Saving…",
  saved: "Saved",
  error: "Download",
};

interface Props {
  photo: Photo;
  width: number;
  downloadStatus: DownloadStatus;
  downloadError: string | null;
  onDownload: () => void;
  onShare: () => void;
}

export function PhotoDetails({
  photo,
  width,
  downloadStatus,
  downloadError,
  onDownload,
  onShare,
}: Props) {
  return (
    <View layout={{ paddingBottom: spacing.md }}>
      <PhotoTile photo={photo} width={width} source="large2x" rounded={false} />
      <View
        layout={{
          gap: spacing.lg,
          paddingHorizontal: spacing.screen,
          paddingTop: spacing.lg,
        }}
      >
        <View
          layout={{
            flexDirection: "row",
            alignItems: "center",
            gap: spacing.md,
          }}
        >
          <Avatar name={photo.photographer.name} />
          <View layout={{ flex: 1, gap: 2 }}>
            <Text variant="strong" numberOfLines={1}>
              {photo.photographer.name}
            </Text>
            <View layout={{ flexDirection: "row", alignItems: "baseline" }}>
              <Text variant="secondary">Photographer on </Text>
              <Link url={photo.photographer.url} variant="secondary">
                Pexels
              </Link>
            </View>
          </View>
          <IconButton icon={icons.share} onPress={onShare} />
        </View>

        {photo.alt ? <Text>{photo.alt}</Text> : null}

        <View
          layout={{
            flexDirection: "row",
            alignItems: "center",
            gap: spacing.sm,
          }}
        >
          <Text variant="secondary">{`${photo.width} × ${photo.height}`}</Text>
          <Text variant="secondary">·</Text>
          <ColorDot color={photo.avgColor} />
        </View>

        <View layout={{ gap: spacing.sm }}>
          <View layout={{ flexDirection: "row", gap: spacing.md }}>
            <Button
              title={downloadTitles[downloadStatus]}
              icon={icons.download}
              onPress={onDownload}
              disabled={downloadStatus === "saving"}
              layout={{ flex: 1 }}
            />
            <Button
              title="View on Pexels"
              variant="secondary"
              onPress={() => void Linking.openURL(photo.url)}
              layout={{ flex: 1 }}
            />
          </View>
          {downloadError ? (
            <Text variant="caption" textAlign="center">
              {downloadError}
            </Text>
          ) : null}
        </View>

        <Title layout={{ paddingTop: spacing.md }}>Similar photos</Title>
      </View>
    </View>
  );
}
