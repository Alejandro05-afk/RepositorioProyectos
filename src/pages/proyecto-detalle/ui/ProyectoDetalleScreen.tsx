// src/pages/proyecto-detalle/ui/ProyectoDetalleScreen.tsx
import { proyectoApi } from '@entities/proyecto-tesis/api/proyectoApi';
import type { ProyectoTesis } from '@entities/proyecto-tesis/model/types';
import { COLORS } from '@shared/config/theme';
import { RequireAuth } from '@shared/lib/auth/RequireAuth';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  id: string;
}

const BADGE_COLOR: Record<ProyectoTesis['estado'], string> = {
  'En Progreso': COLORS.blue,
  Completado: COLORS.green,
  Suspendido: COLORS.red,
};

export function ProyectoDetalleScreen({ id }: Props) {
  return (
    <RequireAuth>
      <ProyectoDetalleContent id={id} />
    </RequireAuth>
  );
}

function ProyectoDetalleContent({ id }: Props) {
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
      const mensaje = e instanceof Error ? e.message : 'Error desconocido';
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
        <Text style={styles.error}>No se pudo cargar el proyecto.</Text>
        {error ? <Text style={styles.errorDetalle}>{error}</Text> : null}
      </View>
    );
  }

  return (
    <ScrollView style={styles.contenedor} contentContainerStyle={styles.contenido}>
      <View style={styles.encabezado}>
        <Text style={styles.titulo}>{proyecto.titulo}</Text>
        <View style={[styles.badge, { backgroundColor: BADGE_COLOR[proyecto.estado] }]}>
          <Text style={styles.badgeTexto}>{proyecto.estado}</Text>
        </View>
      </View>

      <Seccion label="Descripcion" value={proyecto.descripcion || 'Sin descripcion'} />
      <Seccion label="Autores" value={proyecto.autores} />
      <Seccion label="Tutor docente" value={proyecto.tutor_docente} />
      <Seccion label="Tecnologias utilizadas" value={proyecto.tecnologias_utilizadas} />

      <View style={styles.fila}>
        <Seccion label="Fecha de inicio" value={proyecto.fecha_inicio} compact />
        <Seccion label="Fecha de fin" value={proyecto.fecha_fin || 'En progreso'} compact />
      </View>

      <Seccion label="Creado el" value={formatFecha(proyecto.created_at)} />

      {proyecto.documento_url ? (
        <TouchableOpacity
          style={styles.documentoBoton}
          onPress={() => Linking.openURL(proyecto.documento_url as string)}
        >
          <Text style={styles.documentoTexto}>
            Abrir documento PDF{proyecto.documento_nombre ? `: ${proyecto.documento_nombre}` : ""}
          </Text>
        </TouchableOpacity>
      ) : null}

      <TouchableOpacity
        style={styles.editarBoton}
        onPress={() => router.push(`/proyecto/${id}/editar`)}
      >
        <Text style={styles.editarTexto}>Editar proyecto</Text>
      </TouchableOpacity>

      {proyecto.repositorio_github ? (
        <TouchableOpacity
          style={styles.repoBoton}
          onPress={() => Linking.openURL(proyecto.repositorio_github as string)}
        >
          <Text style={styles.repoTexto}>Abrir repositorio en GitHub</Text>
        </TouchableOpacity>
      ) : null}
    </ScrollView>
  );
}

function Seccion({
  label,
  value,
  compact = false,
}: {
  label: string;
  value: string;
  compact?: boolean;
}) {
  return (
    <View style={[styles.seccion, compact && styles.seccionCompacta]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.valor}>{value}</Text>
    </View>
  );
}

function formatFecha(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString('es-EC', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: COLORS.background },
  contenido: { padding: 16, paddingBottom: 32 },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: COLORS.background,
  },
  encabezado: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  titulo: {
    color: COLORS.navy,
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    marginBottom: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeTexto: { color: COLORS.surface, fontSize: 12, fontWeight: '700' },
  seccion: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  seccionCompacta: { flex: 1 },
  fila: { flexDirection: 'row', gap: 10 },
  label: {
    color: COLORS.blue,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  valor: { color: COLORS.text, fontSize: 15, lineHeight: 22 },
  repoBoton: {
    backgroundColor: COLORS.navy,
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  repoTexto: { color: COLORS.surface, fontSize: 15, fontWeight: '700' },
  documentoBoton: {
    backgroundColor: COLORS.goldSoft,
    borderColor: COLORS.gold,
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 10,
  },
  documentoTexto: { color: COLORS.navyDark, fontSize: 15, fontWeight: '800' },
  editarBoton: {
    backgroundColor: COLORS.gold,
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 10,
  },
  editarTexto: { color: COLORS.navyDark, fontSize: 15, fontWeight: '800' },
  error: { color: COLORS.red, fontSize: 16, fontWeight: '700', textAlign: 'center' },
  errorDetalle: { color: COLORS.muted, marginTop: 8, textAlign: 'center' },
});
