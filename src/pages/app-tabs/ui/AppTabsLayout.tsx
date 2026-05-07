// src/pages/app-tabs/ui/AppTabsLayout.tsx
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@shared/config/theme";
import { RequireAuth } from "@shared/lib/auth/RequireAuth";
import { Tabs } from "expo-router";
import React from "react";

export function AppTabsLayout() {
  return (
    <RequireAuth>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: COLORS.gold,
          tabBarInactiveTintColor: "#B8C6D1",
          tabBarStyle: {
            backgroundColor: COLORS.navyDark,
            borderTopColor: COLORS.navy,
          },
          headerStyle: { backgroundColor: COLORS.navy },
          headerTintColor: COLORS.surface,
          headerTitleStyle: { fontWeight: "800" },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Proyectos",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="list" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="registro"
          options={{
            title: "Registrar",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="add-circle" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </RequireAuth>
  );
}
