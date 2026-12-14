import React, { createContext, useContext } from "react";
import type { ToastData } from "./type";



export interface ToastContextType {
  showToast: (
    message: string,
    type?: ToastData["type"],
    icon?: React.ReactNode,
  ) => void;
}
export const ToastProvider = createContext<ToastContextType | null>(null);

export function useToast() {
  const context = useContext(ToastProvider);

  if (!context) throw new Error("Toast context needed!");

  return context;
}
