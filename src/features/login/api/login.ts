// src/features/login/api/login.ts
import { authApi } from "@entities/auth/api/authApi";

export async function login(email: string, password: string) {
  return authApi.signIn(email.trim(), password);
}
