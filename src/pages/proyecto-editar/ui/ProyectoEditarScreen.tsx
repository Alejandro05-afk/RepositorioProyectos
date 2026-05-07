// src/pages/proyecto-editar/ui/ProyectoEditarScreen.tsx
import { proyectoApi } from "@entities/proyecto-tesis/api/proyectoApi";
import type { ProyectoTesis } from "@entities/proyecto-tesis/model/types";
import { EditarProyectoForm } from "@features/editar-proyecto/ui/EditarProyectoForm";
import { COLORS } from "@shared/config/theme";
import { RequireAuth } from "@shared/lib/auth/RequireAuth";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

interface Props {
  id: string;
}

export function ProyectoEditarScreen({ id }: Props) {
  return (
    <RequireAuth>
      <ProyectoEditarContent id={id} />
    </RequireAuth>
  );
}

function ProyectoEditarContent({ id }: Props) {
  const router = useRouter();
  const [proyecto, setProyecto] = useState<ProyectoTesis | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargarProyecto = useCallback(async () => {
    setCargando(true);
    setError(null);

    try {
      const data = await proyectoApi.getById(id);
      setProyecto(data);
    } catch (e) {
      const mensaje = e instanceof Error ? e.message : "Error desconocido";
      setError(mensaje);
    } finally {
      setCargando(false);
    }
  }, [id]);

  useEffect(() => {
    cargarProyecto();
  }, [cargarProyecto]);

  if (cargando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={COLORS.navy} />
      </View>
    );
  }

  if (error || !proyecto) {
    return (
      <View style={styles.centro}>
        <Text style={styles.error}>No se pudo cargar el proyecto para editar.</Text>
        {error ? <Text style={styles.errorDetalle}>{error}</Text> : null}
      </View>
    );
  }

  return (
    <EditarProyectoForm
      proyecto={proyecto}
      onSuccess={() => router.replace("/")}
    />
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: COLORS.background,
  },
  error: {
    color: COLORS.red,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  errorDetalle: { color: COLORS.muted, marginTop: 8, textAlign: "center" },
});
