import { Image, View } from "nitro-ui-renderer";
import nitroMark from "../../assets/nitro-ui-mark.svg";
import nitroWordmark from "../../assets/nitro-ui-wordmark.svg";
import pexelsLogo from "../../assets/pexels-logo.svg";
import { useTheme } from "../../theme";

interface Props {
  height: number;
  color?: string;
}

const nitroLogo = { width: 1004, height: 284, markWidth: 384, markHeight: 176 };
const pexelsLogoRatio = 512 / 227;

export function NitroUILogo({ height, color }: Props) {
  const theme = useTheme();
  const scale = height / nitroLogo.height;
  const width = nitroLogo.width * scale;
  return (
    <View layout={{ width, height }}>
      <Image
        image={nitroMark}
        resizeMode="contain"
        layout={{
          position: "absolute",
          top: 0,
          left: 0,
          width: nitroLogo.markWidth * scale,
          height: nitroLogo.markHeight * scale,
        }}
      />
      <Image
        image={nitroWordmark}
        resizeMode="contain"
        layout={{ width, height }}
        style={{ tintColor: color ?? theme.text }}
      />
    </View>
  );
}

export function PexelsLogo({ height, color }: Props) {
  const theme = useTheme();
  return (
    <Image
      image={pexelsLogo}
      resizeMode="contain"
      layout={{ width: height * pexelsLogoRatio, height }}
      style={{ tintColor: color ?? theme.text }}
    />
  );
}
