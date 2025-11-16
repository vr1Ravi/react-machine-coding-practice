import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { ToastNotificationProps } from ".";
import ToastContainer from "./ToastContainer";

const ToastContext = createContext({});

export const useToastNotification = () => useContext(ToastContext);

function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastNotificationProps[]>([]);

  const addNotification = useCallback(
    (notification: ToastNotificationProps) => {
      setToasts((prev) => [
        ...prev,
        { ...notification, id: notification.id ?? crypto.randomUUID() },
      ]);
    },
    []
  );
  return (
    <ToastContext.Provider value={addNotification}>
      {children}
      <ToastContainer toasts={toasts} />
    </ToastContext.Provider>
  );
}
export default ToastProvider;
