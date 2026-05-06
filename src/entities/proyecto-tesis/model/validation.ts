// src/entities/proyecto-tesis/model/validation.ts
import type { CreateProyectoDto } from "./types";

export interface ValidationError {
  field: keyof CreateProyectoDto;
  message: string;
}

export function validateProyecto(
  dto: Partial<CreateProyectoDto>,
): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!dto.titulo?.trim()) {
    errors.push({ field: "titulo", message: "El titulo es obligatorio" });
  }

  if (!dto.autores?.trim()) {
    errors.push({ field: "autores", message: "Ingresa al menos un autor" });
  }

  if (!dto.tutor_docente?.trim()) {
    errors.push({
      field: "tutor_docente",
      message: "El tutor docente es obligatorio",
    });
  }

  if (!dto.tecnologias_utilizadas?.trim()) {
    errors.push({
      field: "tecnologias_utilizadas",
      message: "Especifica las tecnologias",
    });
  }

  if (!dto.fecha_inicio?.trim()) {
    errors.push({
      field: "fecha_inicio",
      message: "La fecha de inicio es obligatoria",
    });
  }

  if (dto.fecha_inicio && !/^\d{4}-\d{2}-\d{2}$/.test(dto.fecha_inicio)) {
    errors.push({ field: "fecha_inicio", message: "Formato: AAAA-MM-DD" });
  }

  if (dto.repositorio_github && !/^https?:\/\/.+/.test(dto.repositorio_github)) {
    errors.push({
      field: "repositorio_github",
      message: "Debe ser una URL valida",
    });
  }

  return errors;
}
