// src/pages/home/ui/HomeScreen.tsx
import React, { useState } from 'react';
import { Alert, View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { logout } from '@features/logout/api/logout';
import { COLORS } from '@shared/config/theme';
import { AppHeader } from '@shared/ui/app-header/AppHeader';
import { ListaProyectos } from '@widgets/lista-proyectos/ui/ListaProyectos';
import { useRouter } from 'expo-router';

export function HomeScreen() {
  const router = useRouter();
  const [busqueda, setBusqueda] = useState('');

  const handleLogout = async () => {
    try {
      await logout();
      router.replace('/login');
    } catch {
      Alert.alert('Error', 'No se pudo cerrar sesion.');
    }
  };

  return (
    <View style={styles.contenedor}>
      <AppHeader
        title="Proyectos de Tesis"
        subtitle="ESFOT - Tecnologia Superior en Desarrollo de Software"
      />
      <View style={styles.sessionBar}>
        <Text style={styles.sessionText}>Sesion activa</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Cerrar sesion</Text>
        </TouchableOpacity>
      </View>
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
  sessionBar: {
    backgroundColor: COLORS.surface,
    borderBottomColor: COLORS.border,
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sessionText: { color: COLORS.muted, fontSize: 13, fontWeight: '700' },
  logoutButton: {
    backgroundColor: COLORS.redSoft,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  logoutText: { color: COLORS.red, fontSize: 12, fontWeight: '800' },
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
