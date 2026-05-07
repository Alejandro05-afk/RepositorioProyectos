// src/features/logout/api/logout.ts
import { authApi } from "@entities/auth/api/authApi";

export async function logout() {
  return authApi.signOut();
}
