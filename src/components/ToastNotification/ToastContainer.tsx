import type { ToastNotificationProps } from ".";
import ToastNotification from ".";

const ToastContainer = ({ toasts }: { toasts: ToastNotificationProps[] }) => {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <ToastNotification {...toast} key={toast.id} />
      ))}
    </div>
  );
};

export default ToastContainer;
