import styles from "./toast.module.css";
import { Info } from "lucide-react";
import clsx from "clsx";
import type { ToastData } from "./type";

type ToastProps = {
  toast: ToastData | null;
  visible: boolean;
};
export function Toast({toast,visible}:ToastProps) {
  //   const [icon, setIcon] = useState<React.ReactNode>(<Info />);
  //   const [description, setDescription] = useState<string | null>(null);
  //   const [variant, setVariant] = useState<"success" | "error" | "info">("info");

  return (
    <div
      className={clsx(
        "flex a-center px-1 py-2 gap-2",
        styles.base,
        visible && styles.visible,
      )}
    >
      {toast?.icon ?? <Info />} <p>{toast?.message ?? "testing xym lorem"}</p>
    </div>
  );w
}
