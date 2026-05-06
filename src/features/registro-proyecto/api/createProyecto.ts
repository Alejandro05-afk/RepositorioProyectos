// src/features/registro-proyecto/api/createProyecto.ts
import { proyectoApi } from "@entities/proyecto-tesis/api/proyectoApi";
import type { CreateProyectoDto } from "@entities/proyecto-tesis/model/types";

export async function createProyecto(dto: CreateProyectoDto) {
  return proyectoApi.create(dto);
}
