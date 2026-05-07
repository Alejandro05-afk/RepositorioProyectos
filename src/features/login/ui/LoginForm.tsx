// src/features/login/ui/LoginForm.tsx
import { COLORS } from "@shared/config/theme";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { login } from "../api/login";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert("Credenciales requeridas", "Ingresa tu correo y contrasena.");
      return;
    }

    try {
      setSubmitting(true);
      await login(email, password);
      router.replace("/");
    } catch {
      Alert.alert("Inicio de sesion fallido", "Verifica tu correo y contrasena.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Correo electronico</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="usuario@correo.com"
        placeholderTextColor={COLORS.muted}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        style={styles.input}
      />

      <Text style={styles.label}>Contrasena</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Tu contrasena"
        placeholderTextColor={COLORS.muted}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={[styles.button, submitting && styles.buttonDisabled]}
        onPress={handleLogin}
        disabled={submitting}
      >
        {submitting ? (
          <ActivityIndicator color={COLORS.surface} />
        ) : (
          <Text style={styles.buttonText}>Iniciar sesion</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
  label: { color: COLORS.navy, fontSize: 13, fontWeight: "700" },
  input: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    color: COLORS.text,
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  button: {
    backgroundColor: COLORS.navy,
    borderRadius: 8,
    alignItems: "center",
    paddingVertical: 14,
    marginTop: 8,
  },
  buttonDisabled: { opacity: 0.65 },
  buttonText: { color: COLORS.surface, fontSize: 15, fontWeight: "800" },
});
