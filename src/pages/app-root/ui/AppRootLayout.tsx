// src/pages/app-root/ui/AppRootLayout.tsx
import { AuthProvider } from "@shared/lib/auth/AuthProvider";
import { Stack } from "expo-router";
import React from "react";

export function AppRootLayout() {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#12385B" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { fontWeight: "800" },
          contentStyle: { backgroundColor: "#F3F7FA" },
        }}
      >
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="proyecto/[id]" options={{ title: "Detalle del proyecto" }} />
        <Stack.Screen name="proyecto/[id]/editar" options={{ title: "Editar proyecto" }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </AuthProvider>
  );
}
