// src/features/eliminar-proyecto/api/deleteProyecto.ts
import { proyectoApi } from "@entities/proyecto-tesis/api/proyectoApi";

export async function deleteProyecto(id: string) {
  return proyectoApi.remove(id);
}
