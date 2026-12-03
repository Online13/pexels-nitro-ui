import { Platform } from "nitro-ui-core";

export const API_BASE_URL = Platform.select({
  ios: "http://localhost:8787",
  android: "http://localhost:8788",
});
