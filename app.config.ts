import { ConfigContext, ExpoConfig } from "expo/config";

const IS_DEV = process.env.APP_VARIANT === "development";

const devPlugins: NonNullable<ExpoConfig["plugins"]> = IS_DEV
  ? [["expo-dev-client", { launchMode: "most-recent" }]]
  : [];

const config = ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: IS_DEV ? "Deckhand (Dev)" : "Deckhand",
  slug: "coolifyManager",
  version: "1.6.0",
  githubUrl: "https://github.com/ontech7/deckhand-for-coolify-app",
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  scheme: IS_DEV ? "coolifymanager-dev" : "coolifymanager",
  userInterfaceStyle: "dark",
  ios: {
    supportsTablet: true,
    bundleIdentifier: IS_DEV
      ? "com.ontech7.coolifyManager.dev"
      : "com.ontech7.coolifyManager",
  },
  android: {
    adaptiveIcon: {
      backgroundImage: "./assets/images/adaptive-icon-bg.png",
      foregroundImage: "./assets/images/adaptive-icon.png",
    },
    predictiveBackGestureEnabled: false,
    package: IS_DEV
      ? "com.ontech7.coolifyManager.dev"
      : "com.ontech7.coolifyManager",
  },
  web: {
    output: "static" as const,
    favicon: "./assets/images/favicon.png",
  },
  plugins: [
    "expo-router",
    "expo-font",
    ["expo-secure-store", { faceIDPermission: false }],
    "expo-status-bar",
    [
      "expo-build-properties",
      {
        android: {
          usesCleartextTraffic: true,
          enableMinifyInReleaseBuilds: true,
          enableShrinkResourcesInReleaseBuilds: true,
        },
      },
    ],
    [
      "expo-splash-screen",
      {
        image: "./assets/images/adaptive-icon.png",
        imageWidth: 290,
        backgroundColor: "#16213E",
      },
    ],
    ...devPlugins,
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    router: {},
    eas: {
      projectId: "832c4fd0-161f-487c-a726-6ab72ba0b768",
    },
  },
});

export default config;
