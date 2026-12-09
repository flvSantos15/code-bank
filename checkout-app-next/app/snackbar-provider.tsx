"use client";

import { SnackbarProvider } from "notistack";
import type { ReactNode } from "react";

export default function AppSnackbarProvider({ children }: { children: ReactNode }) {
  return <SnackbarProvider>{children}</SnackbarProvider>;
}
