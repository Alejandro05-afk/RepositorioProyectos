// src/shared/ui/app-header/AppHeader.tsx
import { BRAND_IMAGE_URL, COLORS } from "@shared/config/theme";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

interface Props {
  title: string;
  subtitle?: string;
}

export function AppHeader({ title, subtitle }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.brandBlock}>
        <Image source={{ uri: BRAND_IMAGE_URL }} style={styles.logo} resizeMode="contain" />
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
      <View style={styles.accentBar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.navyDark,
  },
  brandBlock: { flexDirection: "row", alignItems: "center", gap: 12 },
  logo: {
    width: 58,
    height: 58,
    borderRadius: 8,
    backgroundColor: COLORS.surface,
  },
  titleBlock: { flex: 1 },
  title: {
    color: COLORS.surface,
    fontSize: 20,
    fontWeight: "800",
    lineHeight: 24,
  },
  subtitle: {
    color: "#DDEBF3",
    fontSize: 13,
    lineHeight: 18,
    marginTop: 3,
  },
  accentBar: {
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.gold,
    marginTop: 14,
    width: 112,
  },
});
