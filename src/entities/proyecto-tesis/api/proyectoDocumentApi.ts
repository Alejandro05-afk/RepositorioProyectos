// src/entities/proyecto-tesis/api/proyectoDocumentApi.ts
import { supabase } from "@shared/api/supabase";

const BUCKET = "documentos-proyectos";

export interface ProyectoDocumentoUpload {
  uri: string;
  name: string;
  mimeType?: string;
}

function sanitizeFileName(name: string) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9.-]/g, "-")
    .replace(/-+/g, "-")
    .toLowerCase();
}

export const proyectoDocumentApi = {
  async upload(file: ProyectoDocumentoUpload) {
    const response = await fetch(file.uri);
    const arrayBuffer = await response.arrayBuffer();
    const path = `${Date.now()}-${sanitizeFileName(file.name)}`;

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, arrayBuffer, {
        contentType: file.mimeType ?? "application/pdf",
        upsert: true,
      });

    if (error) {
      console.error("[proyectoDocumentApi.upload]", error.message);
      throw new Error(error.message);
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);

    return {
      path,
      url: data.publicUrl,
      name: file.name,
    };
  },

  async delete(path: string) {
    const { error } = await supabase.storage
      .from(BUCKET)
      .remove([path]);

    if (error) {
      console.error("[proyectoDocumentApi.delete]", error.message);
      throw new Error(error.message);
    }
  },
};
