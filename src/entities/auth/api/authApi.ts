// src/entities/auth/api/authApi.ts
import { supabase } from "@shared/api/supabase";

export const authApi = {
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw new Error(error.message);

    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) throw new Error(error.message);
  },
};
