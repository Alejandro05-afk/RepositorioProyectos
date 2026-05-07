// src/features/editar-proyecto/ui/EditarProyectoForm.tsx
import { proyectoDocumentApi } from "@entities/proyecto-tesis/api/proyectoDocumentApi";
import type {
    CreateProyectoDto,
    ProyectoTesis,
} from "@entities/proyecto-tesis/model/types";
import { ProyectoForm, type SelectedDocument } from "@features/proyecto-form/ui/ProyectoForm";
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
    documento_url: proyecto.documento_url ?? "",
    documento_path: proyecto.documento_path ?? "",
    documento_nombre: proyecto.documento_nombre ?? "",
    estado: proyecto.estado,
  };
}

export function EditarProyectoForm({ proyecto, onSuccess }: Props) {
  const handleGuardar = async (values: CreateProyectoDto, document?: SelectedDocument) => {
    try {
      let payload = values;

      // Si se sube un nuevo documento, eliminar el anterior primero
      if (document && proyecto.documento_path) {
        try {
          await proyectoDocumentApi.delete(proyecto.documento_path);
        } catch (error) {
          console.error("Error al eliminar documento anterior:", error);
        }
      }

      if (document) {
        const uploaded = await proyectoDocumentApi.upload(document);
        payload = {
          ...values,
          documento_url: uploaded.url,
          documento_path: uploaded.path,
          documento_nombre: uploaded.name,
        };
      }

      await updateProyecto(proyecto.id, payload);
      Alert.alert("Proyecto actualizado", "Los cambios se guardaron correctamente.", [
        { text: "OK", onPress: onSuccess },
      ]);
    } catch {
      Alert.alert("Error", "No se pudo actualizar el proyecto. Verifica tu conexion.");
    }
  };

  const handleEliminarDocumento = async () => {
    if (proyecto.documento_path) {
      await proyectoDocumentApi.delete(proyecto.documento_path);
    }
  };

  return (
    <ProyectoForm
      title="Editar Proyecto de Tesis"
      subtitle="Actualiza los datos principales del proyecto."
      submitLabel="Guardar Cambios"
      defaultValues={toForm(proyecto)}
      onSubmit={handleGuardar}
      onDeleteDocument={handleEliminarDocumento}
    />
  );
}
