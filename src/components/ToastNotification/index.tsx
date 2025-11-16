import { NOTIFICATION_POSITION, NOTIFICATION_TYPE } from "./resources";
import "./style.css";

import type { NotificationPosition, NotificationType } from "./types";
import { getNotificationIcon, getNotificationPostion } from "./utils";

export type ToastNotificationProps = {
  id?: string;
  title: string;
  description?: string;
  onRemove: (id?: string) => void;
  cta?: any;
  type?: NotificationType;
  position?: NotificationPosition;
};
const ToastNotification = ({
  id,
  cta,
  onRemove,
  title,
  type = NOTIFICATION_TYPE.info,
  description,
  position = NOTIFICATION_POSITION.topRight,
}: ToastNotificationProps) => {
  const handleRemoveNotification = () => {
    onRemove(id);
  };
  return (
    <div
      data-type={type}
      data-position={getNotificationPostion(position)}
      className="toast"
    >
      {/* close button */}
      <button className="toast-close" onClick={handleRemoveNotification}>
        &times;
      </button>
      {/* content */}
      <div className="toast-content">
        <div className="toast-info">
          <img src={getNotificationIcon(type)} height={"24px"} width={"24px"} />
          <div className="toast-title-desc">
            <span>{title}</span>
            {!!description && <span>{description}</span>}
          </div>
        </div>

        {!!cta && <div className="toast-cta">{cta}</div>}
      </div>
      {/* progress bar */}
      <div className="toast-progress"></div>
    </div>
  );
};

export default ToastNotification;
