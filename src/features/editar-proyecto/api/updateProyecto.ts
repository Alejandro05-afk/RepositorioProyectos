// src/features/editar-proyecto/api/updateProyecto.ts
import { proyectoApi } from "@entities/proyecto-tesis/api/proyectoApi";
import type { UpdateProyectoDto } from "@entities/proyecto-tesis/model/types";

export async function updateProyecto(id: string, dto: UpdateProyectoDto) {
  return proyectoApi.update(id, dto);
}
