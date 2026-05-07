// src/features/registro-proyecto/ui/RegistroProyectoForm.tsx
import { proyectoDocumentApi } from "@entities/proyecto-tesis/api/proyectoDocumentApi";
import type { CreateProyectoDto } from "@entities/proyecto-tesis/model/types";
import { ProyectoForm, type SelectedDocument } from "@features/proyecto-form/ui/ProyectoForm";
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
  documento_url: "",
  documento_path: "",
  documento_nombre: "",
  estado: "En Progreso",
};

interface Props {
  onSuccess?: () => void;
}

export function RegistroProyectoForm({ onSuccess }: Props) {
  const handleGuardar = async (values: CreateProyectoDto, document?: SelectedDocument) => {
    try {
      let payload = values;

      if (document) {
        const uploaded = await proyectoDocumentApi.upload(document);
        payload = {
          ...values,
          documento_url: uploaded.url,
          documento_path: uploaded.path,
          documento_nombre: uploaded.name,
        };
      }

      await createProyecto(payload);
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
