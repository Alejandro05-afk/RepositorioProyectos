// src/widgets/proyecto-card/ProyectoCard.tsx
import type { ProyectoTesis } from '@entities/proyecto-tesis/model/types';
import { COLORS } from '@shared/config/theme';
import { AnimatedBadge } from '@shared/ui/animation/AnimatedBadge';
import { AnimatedCard } from '@shared/ui/animation/AnimatedCard';
import React from 'react';
import {
  Alert,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const BADGE_COLOR: Record<string, string> = {
  'En Progreso': COLORS.blue,
  Completado: COLORS.green,
  Suspendido: COLORS.red,
};

interface Props {
  proyecto: ProyectoTesis;
  onPress?: () => void;
  onDelete?: () => Promise<void> | void;
  index?: number;
}

export function ProyectoCard({ proyecto, onPress, onDelete, index = 0 }: Props) {
  const abrirRepo = () => {
    if (proyecto.repositorio_github) {
      Linking.openURL(proyecto.repositorio_github);
    }
  };

  const confirmarEliminar = () => {
    Alert.alert(
      'Eliminar proyecto',
      `Esta accion eliminara "${proyecto.titulo}" de forma permanente.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            void onDelete?.();
          },
        },
      ],
    );
  };

  return (
    <AnimatedCard index={index} style={styles.tarjeta}>
      <Pressable
        style={({ pressed }) => [
          pressed && onPress ? styles.tarjetaPresionada : null,
        ]}
        onPress={onPress}
        accessibilityRole={onPress ? 'button' : undefined}
      >
        <View style={styles.encabezado}>
          <Text style={styles.titulo} numberOfLines={2}>
            {proyecto.titulo}
          </Text>
          <AnimatedBadge
            label={proyecto.estado}
            color={BADGE_COLOR[proyecto.estado]}
            delay={index * 80 + 150}
          />
        </View>

        <Text style={styles.etiqueta}>Autores</Text>
        <Text style={styles.valor}>{proyecto.autores}</Text>

        <Text style={styles.etiqueta}>Tutor Docente</Text>
        <Text style={styles.valor}>{proyecto.tutor_docente}</Text>

        <Text style={styles.etiqueta}>Tecnologias</Text>
        <Text style={styles.valor}>{proyecto.tecnologias_utilizadas}</Text>

        <View style={styles.filaFechas}>
          <View style={styles.fecha}>
            <Text style={styles.etiqueta}>Inicio</Text>
            <Text style={styles.valor}>{proyecto.fecha_inicio}</Text>
          </View>
          {proyecto.fecha_fin ? (
            <View style={styles.fecha}>
              <Text style={styles.etiqueta}>Fin</Text>
              <Text style={styles.valor}>{proyecto.fecha_fin}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.acciones}>
          {proyecto.repositorio_github ? (
            <TouchableOpacity style={styles.repoBoton} onPress={abrirRepo}>
              <Text style={styles.repoTexto}>Ver en GitHub</Text>
            </TouchableOpacity>
          ) : null}

          {onDelete ? (
            <TouchableOpacity style={styles.eliminarBoton} onPress={confirmarEliminar}>
              <Text style={styles.eliminarTexto}>Eliminar</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </Pressable>
    </AnimatedCard>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    marginBottom: 12,
  },
  tarjetaPresionada: { opacity: 0.86 },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titulo: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.navy,
    flex: 1,
    marginRight: 8,
  },
  etiqueta: { fontSize: 11, color: COLORS.muted, fontWeight: '700', marginTop: 8 },
  valor: { fontSize: 14, color: COLORS.text, marginTop: 2 },
  filaFechas: { flexDirection: 'row', gap: 24 },
  fecha: { flex: 1 },
  acciones: { flexDirection: 'row', gap: 10, flexWrap: 'wrap', marginTop: 12 },
  repoBoton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 8,
  },
  repoTexto: { color: COLORS.blue, fontSize: 13, fontWeight: '700' },
  eliminarBoton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: COLORS.redSoft,
    borderRadius: 8,
  },
  eliminarTexto: { color: COLORS.red, fontSize: 13, fontWeight: '700' },
});
