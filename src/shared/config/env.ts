// src/shared/config/env.ts
 
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/, '');
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim();
 
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Faltan variables de entorno. Crea el archivo .env con ' +
    'EXPO_PUBLIC_SUPABASE_URL y EXPO_PUBLIC_SUPABASE_ANON_KEY'
  );
}

const parsedSupabaseUrl = new URL(supabaseUrl);

if (parsedSupabaseUrl.pathname !== '/') {
  throw new Error(
    'EXPO_PUBLIC_SUPABASE_URL debe ser la URL base del proyecto, por ejemplo ' +
    'https://tu-proyecto.supabase.co. No incluyas rutas como /rest/v1.'
  );
}
 
export const ENV = {
  supabaseUrl: parsedSupabaseUrl.origin,
  supabaseAnonKey,
} as const;
