import type { Photo } from "@nitro-ui-pexel/shared";
import { AnimationCurve, Image, View, type ViewRef } from "nitro-ui-renderer";
import { ImageLoader } from "nitro-ui-renderer/hybrids";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, radius } from "../../theme";
import { Pressable } from "../core/Pressable";

interface Props {
  photo: Photo;
  width: number;
  height?: number;
  onPress?: (photo: Photo) => void;
  source?: keyof Photo["src"];
  image?: ImageLoader;
  rounded?: boolean;
}

export function PhotoTile({
  photo,
  width,
  height: fixedHeight,
  onPress,
  source = "medium",
  image,
  rounded = true,
}: Props) {
  const height = fixedHeight ?? (width * photo.height) / photo.width;

  return (
    <Pressable
      onPress={onPress ? () => onPress(photo) : undefined}
      disabled={!onPress}
      style={{
        background: photo.avgColor,
        cornerRadius: rounded ? radius.md : 0,
        cornerCurve: "continuous",
      }}
      layout={{ width, height, overflow: "hidden" }}
    >
      {image ? (
        <Image image={image} resizeMode="cover" layout={{ width, height }} />
      ) : (
        <RemotePhoto url={photo.src[source]} width={width} height={height} />
      )}
    </Pressable>
  );
}

function RemotePhoto({ url, width, height }: { url: string; width: number; height: number }) {
  const [loaded, setLoaded] = useState(false);
  const image = useRef<ViewRef>(null);
  const currentUrl = useRef(url);

  const loader = useMemo(
    () =>
      new ImageLoader(async () => {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Image request failed: ${response.status}`);
        }
        const bytes = await response.arrayBuffer();
        if (currentUrl.current === url) {
          setLoaded(true);
        }
        return bytes;
      }),
    [url],
  );

  useEffect(() => {
    currentUrl.current = url;
    setLoaded(false);
    if (image.current) {
      image.current.opacity = 0;
    }
  }, [url]);

  useEffect(() => {
    const view = image.current;
    if (!loaded || !view) {
      return;
    }
    view
      .animate(motion.fade, AnimationCurve.EaseOut, () => {
        view.opacity = 1;
      })
      .startAnimation();
  }, [loaded]);

  return (
    <View ref={image} layout={{ width, height }}>
      <Image image={loader} recyclingKey={url} resizeMode="cover" layout={{ width, height }} />
    </View>
  );
}
