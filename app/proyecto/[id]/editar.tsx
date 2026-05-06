import { ProyectoEditarScreen } from "@pages/proyecto-editar/ui/ProyectoEditarScreen";
import { Stack, useLocalSearchParams } from "expo-router";

export default function ProyectoEditarRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <>
      <Stack.Screen options={{ title: "Editar proyecto" }} />
      <ProyectoEditarScreen id={id} />
    </>
  );
}
