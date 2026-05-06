// app/_layout.tsx

import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#12385B" },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: { fontWeight: "800" },
        contentStyle: { backgroundColor: "#F3F7FA" },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}
