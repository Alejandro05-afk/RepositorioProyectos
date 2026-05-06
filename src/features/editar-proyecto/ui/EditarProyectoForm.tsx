// src/features/editar-proyecto/ui/EditarProyectoForm.tsx
import type {
  CreateProyectoDto,
  ProyectoTesis,
} from "@entities/proyecto-tesis/model/types";
import { ProyectoForm } from "@features/proyecto-form/ui/ProyectoForm";
import { Alert } from "react-native";
import { updateProyecto } from "../api/updateProyecto";

interface Props {
  proyecto: ProyectoTesis;
  onSuccess?: () => void;
}

function toForm(proyecto: ProyectoTesis): CreateProyectoDto {
  return {
    titulo: proyecto.titulo,
    descripcion: proyecto.descripcion,
    autores: proyecto.autores,
    tutor_docente: proyecto.tutor_docente,
    tecnologias_utilizadas: proyecto.tecnologias_utilizadas,
    fecha_inicio: proyecto.fecha_inicio,
    fecha_fin: proyecto.fecha_fin ?? "",
    repositorio_github: proyecto.repositorio_github ?? "",
    estado: proyecto.estado,
  };
}

export function EditarProyectoForm({ proyecto, onSuccess }: Props) {
  const handleGuardar = async (values: CreateProyectoDto) => {
    try {
      await updateProyecto(proyecto.id, values);
      Alert.alert("Proyecto actualizado", "Los cambios se guardaron correctamente.", [
        { text: "OK", onPress: onSuccess },
      ]);
    } catch {
      Alert.alert("Error", "No se pudo actualizar el proyecto. Verifica tu conexion.");
    }
  };

  return (
    <ProyectoForm
      title="Editar Proyecto de Tesis"
      subtitle="Actualiza los datos principales del proyecto."
      submitLabel="Guardar Cambios"
      defaultValues={toForm(proyecto)}
      onSubmit={handleGuardar}
    />
  );
}
