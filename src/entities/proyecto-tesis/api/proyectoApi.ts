import { supabase } from "@shared/api/supabase";
import type {
  CreateProyectoDto,
  ProyectoTesis,
  UpdateProyectoDto,
} from "../model/types";

const TABLE = "proyectos_tesis";

export const proyectoApi = {
  /** Obtiene todos los proyectos ordenados por fecha de creación */
  async getAll(): Promise<ProyectoTesis[]> {
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[proyectoApi.getAll]", error.message);
      throw new Error(error.message);
    }
    return data ?? [];
  },

  /** Obtiene un proyecto por su ID */
  async getById(id: string): Promise<ProyectoTesis> {
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  /** Crea un nuevo proyecto de tesis */
  async create(dto: CreateProyectoDto): Promise<ProyectoTesis> {
    const payload: CreateProyectoDto = { ...dto };

    // Evita enviar strings vacios a columnas opcionales (ej. fecha/date).
    if (!payload.fecha_fin?.trim()) delete payload.fecha_fin;
    if (!payload.repositorio_github?.trim()) delete payload.repositorio_github;
    if (!payload.documento_url?.trim()) delete payload.documento_url;
    if (!payload.documento_path?.trim()) delete payload.documento_path;
    if (!payload.documento_nombre?.trim()) delete payload.documento_nombre;

    const { data, error } = await supabase
      .from(TABLE)
      .insert([payload])
      .select()
      .single();

    if (error) {
      console.error("[proyectoApi.create]", error.message);
      throw new Error(error.message);
    }
    return data;
  },

  async update(id: string, dto: UpdateProyectoDto): Promise<ProyectoTesis> {
    const payload = { ...dto } as Record<string, string | null | undefined>;

    if ("fecha_fin" in payload && !payload.fecha_fin?.trim()) {
      payload.fecha_fin = null;
    }

    if ("repositorio_github" in payload && !payload.repositorio_github?.trim()) {
      payload.repositorio_github = null;
    }

    if ("documento_url" in payload && !payload.documento_url?.trim()) {
      payload.documento_url = null;
    }

    if ("documento_path" in payload && !payload.documento_path?.trim()) {
      payload.documento_path = null;
    }

    if ("documento_nombre" in payload && !payload.documento_nombre?.trim()) {
      payload.documento_nombre = null;
    }

    const { data, error } = await supabase
      .from(TABLE)
      .update(payload)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("[proyectoApi.update]", error.message);
      throw new Error(error.message);
    }

    return data;
  },

  /** Busca proyectos por título o autor */
  async remove(id: string): Promise<void> {
    const { error } = await supabase.from(TABLE).delete().eq("id", id);

    if (error) {
      console.error("[proyectoApi.remove]", error.message);
      throw new Error(error.message);
    }
  },

  async search(query: string): Promise<ProyectoTesis[]> {
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .ilike("titulo", `%${query}%`)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data ?? [];
  },
};
