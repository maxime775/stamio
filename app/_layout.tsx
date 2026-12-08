import "react-native-gesture-handler";
import { Stack, usePathname } from "expo-router";
import Head from "expo-router/head";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppHeader } from "@/components/AppHeader";
import { AuthProvider } from "@/components/AuthProvider";
import { configureGlobalTypography, palette } from "@/lib/design";
import { useStamioFonts } from "@/lib/useStamioFonts";

const DEFAULT_META_DESCRIPTION = "Exprimez votre position sur les sujets qui vous animent, échangez et découvrez les résultats agrégés des sondages Stamio.";
const CANONICAL_ORIGIN = "https://stamio.fr";
const STATIC_CANONICAL_PATHS = new Set([
  "/",
  "/about",
  "/themes",
  "/themes/economie",
  "/themes/politique",
  "/themes/societe",
  "/themes/sport",
  "/results",
  "/mentions-legales",
  "/conditions-utilisation",
  "/confidentialite"
]);

export default function RootLayout() {
  const [fontsLoaded, fontError] = useStamioFonts();
  const pathname = usePathname();
  const pathnameWithoutSearchOrHash = pathname.split(/[?#]/, 1)[0];
  const canonicalPath = pathnameWithoutSearchOrHash === "/"
    ? pathnameWithoutSearchOrHash
    : pathnameWithoutSearchOrHash.replace(/\/+$/, "");
  const canonicalUrl = STATIC_CANONICAL_PATHS.has(canonicalPath)
    ? `${CANONICAL_ORIGIN}${canonicalPath}`
    : null;
  if (!fontsLoaded && !fontError) return <View style={{ flex: 1, backgroundColor: palette.canvas }} />;
  configureGlobalTypography();

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Head>
          <meta name="description" content={DEFAULT_META_DESCRIPTION} />
          {canonicalUrl ? <link rel="canonical" href={canonicalUrl} /> : null}
        </Head>
        <StatusBar style="light" />
        <View style={{ flex: 1, backgroundColor: palette.canvas }}>
          <AppHeader />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: palette.canvas }
            }}
          />
        </View>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
