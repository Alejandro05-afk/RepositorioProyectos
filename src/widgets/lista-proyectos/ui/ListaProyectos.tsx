// src/widgets/lista-proyectos/ui/ListaProyectos.tsx
import { proyectoApi } from "@entities/proyecto-tesis/api/proyectoApi";
import type { ProyectoTesis } from "@entities/proyecto-tesis/model/types";
import { deleteProyecto } from "@features/eliminar-proyecto/api/deleteProyecto";
import { COLORS } from "@shared/config/theme";
import { ProyectoCard } from "@widgets/proyecto-card/ProyectoCard";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text } from "react-native";

interface Props {
  searchQuery?: string;
}

export function ListaProyectos({ searchQuery = "" }: Props) {
  const router = useRouter();
  const [proyectos, setProyectos] = useState<ProyectoTesis[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const primeraEntrada = useRef(true);
  const query = searchQuery.trim();

  const cargarProyectos = useCallback(async (silent = false) => {
    if (!silent) setCargando(true);
    setError(null);

    try {
      const data = query ? await proyectoApi.search(query) : await proyectoApi.getAll();
      setProyectos(data);
    } catch (e) {
      const mensaje = e instanceof Error ? e.message : "Error desconocido";
      setError(mensaje);
    } finally {
      if (!silent) setCargando(false);
    }
  }, [query]);

  const eliminarProyecto = useCallback(async (id: string) => {
    try {
      await deleteProyecto(id);
      setProyectos((actuales) => actuales.filter((proyecto) => proyecto.id !== id));
    } catch {
      Alert.alert("Error", "No se pudo eliminar el proyecto. Intenta nuevamente.");
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      cargarProyectos();
    }, query ? 350 : 0);

    return () => clearTimeout(timeoutId);
  }, [cargarProyectos, query]);

  useFocusEffect(
    useCallback(() => {
      if (primeraEntrada.current) {
        primeraEntrada.current = false;
        return;
      }

      cargarProyectos(true);
    }, [cargarProyectos]),
  );

  if (cargando)
    return (
      <ActivityIndicator size="large" color={COLORS.navy} style={styles.centro} />
    );

  if (error)
    return <Text style={styles.error}>Error al cargar proyectos: {error}</Text>;

  if (proyectos.length === 0) {
    const mensaje = query
      ? "No hay proyectos que coincidan con la busqueda."
      : "No hay proyectos registrados aun.";

    return <Text style={styles.vacio}>{mensaje}</Text>;
  }

  return (
    <FlatList
      data={proyectos}
      keyExtractor={(p) => p.id}
      renderItem={({ item, index }) => (
        <ProyectoCard
          proyecto={item}
          index={index}
          onPress={() => router.push(`/proyecto/${item.id}`)}
          onDelete={() => eliminarProyecto(item.id)}
        />
      )}
      contentContainerStyle={styles.lista}
    />
  );
}

const styles = StyleSheet.create({
  lista: { padding: 16 },
  centro: { flex: 1, justifyContent: "center" },
  error: { color: COLORS.red, textAlign: "center", padding: 20 },
  vacio: { color: COLORS.muted, textAlign: "center", padding: 40 },
});
