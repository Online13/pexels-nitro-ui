import { Platform } from "nitro-ui-core";
import type { TabBarIcon } from "nitro-ui-navigation";
import backSvg from "./back.svg";
import chevronSvg from "./chevron.svg";
import clearSvg from "./clear.svg";
import downloadSvg from "./download.svg";
import filterSvg from "./filter.svg";
import homeSvg from "./home.svg";
import infoSvg from "./info.svg";
import paletteSvg from "./palette.svg";
import searchSvg from "./search.svg";
import shareSvg from "./share.svg";
import spinnerSvg from "./spinner.svg";

export type IconSource = TabBarIcon;

export const icons = {
  back: Platform.select<IconSource, IconSource>({ ios: { sfSymbol: "chevron.left" }, android: backSvg }),
  chevron: Platform.select<IconSource, IconSource>({ ios: { sfSymbol: "chevron.right" }, android: chevronSvg }),
  clear: Platform.select<IconSource, IconSource>({ ios: { sfSymbol: "xmark.circle.fill" }, android: clearSvg }),
  download: Platform.select<IconSource, IconSource>({ ios: { sfSymbol: "arrow.down.to.line" }, android: downloadSvg }),
  filter: Platform.select<IconSource, IconSource>({ ios: { sfSymbol: "slider.horizontal.3" }, android: filterSvg }),
  home: Platform.select<IconSource, IconSource>({ ios: { sfSymbol: "house" }, android: homeSvg }),
  info: Platform.select<IconSource, IconSource>({ ios: { sfSymbol: "info.circle" }, android: infoSvg }),
  palette: Platform.select<IconSource, IconSource>({ ios: { sfSymbol: "paintpalette" }, android: paletteSvg }),
  search: Platform.select<IconSource, IconSource>({ ios: { sfSymbol: "magnifyingglass" }, android: searchSvg }),
  share: Platform.select<IconSource, IconSource>({ ios: { sfSymbol: "square.and.arrow.up" }, android: shareSvg }),
  spinner: spinnerSvg,
};
