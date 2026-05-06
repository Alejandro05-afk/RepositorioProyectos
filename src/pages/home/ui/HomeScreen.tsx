// src/pages/home/ui/HomeScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { COLORS } from '@shared/config/theme';
import { AppHeader } from '@shared/ui/app-header/AppHeader';
import { ListaProyectos } from '@widgets/lista-proyectos/ui/ListaProyectos';

export function HomeScreen() {
  const [busqueda, setBusqueda] = useState('');

  return (
    <View style={styles.contenedor}>
      <AppHeader
        title="Proyectos de Tesis"
        subtitle="ESFOT - Tecnologia Superior en Desarrollo de Software"
      />
      <View style={styles.busquedaContenedor}>
        <Text style={styles.busquedaLabel}>Buscar proyectos</Text>
        <TextInput
          value={busqueda}
          onChangeText={setBusqueda}
          placeholder="Buscar por titulo"
          placeholderTextColor={COLORS.muted}
          style={styles.busquedaInput}
          autoCapitalize="sentences"
          autoCorrect={false}
          returnKeyType="search"
        />
      </View>
      <ListaProyectos searchQuery={busqueda} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: COLORS.background },
  busquedaContenedor: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 4,
  },
  busquedaLabel: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },
  busquedaInput: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    color: COLORS.text,
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
});
