export interface ToastData {
  id: string;
  message: string;
  type?: "success" | "error" | "info";
  icon?: React.ReactNode;
}