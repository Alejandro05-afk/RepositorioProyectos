// src/shared/lib/auth/RequireAuth.tsx
import { Redirect } from "expo-router";
import React from "react";
import { useAuth } from "./AuthProvider";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { session } = useAuth();

  if (!session) {
    return <Redirect href="/login" />;
  }

  return <>{children}</>;
}
