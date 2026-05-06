import { ProyectoDetalleScreen } from '@pages/proyecto-detalle/ui/ProyectoDetalleScreen';
import { Stack, useLocalSearchParams } from 'expo-router';

export default function ProyectoDetalleRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <>
      <Stack.Screen options={{ title: 'Detalle del proyecto' }} />
      <ProyectoDetalleScreen id={id} />
    </>
  );
}
