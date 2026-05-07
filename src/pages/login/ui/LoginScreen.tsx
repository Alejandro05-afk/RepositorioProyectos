// src/pages/login/ui/LoginScreen.tsx
import { LoginForm } from "@features/login/ui/LoginForm";
import { AppHeader } from "@shared/ui/app-header/AppHeader";
import { COLORS } from "@shared/config/theme";
import { Redirect } from "expo-router";
import React from "react";
import { KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { useAuth } from "@shared/lib/auth/AuthProvider";

export function LoginScreen() {
  const { session } = useAuth();

  if (session) {
    return <Redirect href="/" />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <AppHeader title="ESFOT Tesis" subtitle="Acceso privado a proyectos academicos" />
        <View style={styles.content}>
          <View style={styles.centeredForm}>
            <Text style={styles.title}>Inicia sesion</Text>
            <Text style={styles.subtitle}>
              Usa tu cuenta autorizada para consultar y registrar proyectos.
            </Text>
            <LoginForm />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.navy },
  keyboardView: { flex: 1, backgroundColor: COLORS.background },
  content: { flex: 1, justifyContent: "center", paddingHorizontal: 20, paddingBottom: 20 },
  centeredForm: { padding: 4 },
  title: { color: COLORS.navy, fontSize: 24, fontWeight: "800", marginBottom: 6 },
  subtitle: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginBottom: 22 },
});
