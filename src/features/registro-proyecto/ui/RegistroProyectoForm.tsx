// src/features/registro-proyecto/ui/RegistroProyectoForm.tsx
import type { CreateProyectoDto } from "@entities/proyecto-tesis/model/types";
import { ProyectoForm } from "@features/proyecto-form/ui/ProyectoForm";
import { Alert } from "react-native";
import { createProyecto } from "../api/createProyecto";

const FORM_INICIAL: CreateProyectoDto = {
  titulo: "",
  descripcion: "",
  autores: "",
  tutor_docente: "",
  tecnologias_utilizadas: "",
  fecha_inicio: "",
  fecha_fin: "",
  repositorio_github: "",
  estado: "En Progreso",
};

interface Props {
  onSuccess?: () => void;
}

export function RegistroProyectoForm({ onSuccess }: Props) {
  const handleGuardar = async (values: CreateProyectoDto) => {
    try {
      await createProyecto(values);
      Alert.alert("Proyecto registrado", "El proyecto de tesis se guardo correctamente.", [
        { text: "OK", onPress: onSuccess },
      ]);
    } catch {
      Alert.alert("Error", "No se pudo guardar el proyecto. Verifica tu conexion.");
    }
  };

  return (
    <ProyectoForm
      title="Nuevo Proyecto de Tesis"
      subtitle="ESFOT - Tecnologia Superior en Desarrollo de Software"
      submitLabel="Registrar Proyecto"
      defaultValues={FORM_INICIAL}
      onSubmit={handleGuardar}
    />
  );
}
