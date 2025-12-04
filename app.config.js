const IS_DEV = process.env.NODE_ENV !== 'production';

export default {
  expo: {
    name: IS_DEV ? "NRK (Dev)" : "NRK",
    slug: "nrk-no-app-crossplatform",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/images/ic_launcher-playstore.png",
    scheme: "nrknoappcrossplatform",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    ios: {
      supportsTablet: true,
      bundleIdentifier: "nrk-nrkno-app-ios",
    },
    android: {
      package: "nrk-nrkno-app-android",
      adaptiveIcon: {
        backgroundColor: "#ffffff",
        foregroundImage: "./assets/images/ic_launcher-playstore.png",
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: {
      output: "static",
      favicon: "./assets/images/favicon.png",
    },
    plugins: [
      "expo-router",
      "expo-font",
      [
        "expo-splash-screen",
        {
          image: "./assets/images/splash-icon.png",
          imageWidth: 200,
          resizeMode: "contain",
          backgroundColor: "#ffffff",
          dark: {
            backgroundColor: "#000000",
          },
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
      reactCompiler: true,
    },
  },
};
