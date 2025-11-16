import { NOTIFICATION_ICON, NOTIFICATION_POSITION } from "../resources";
import type { NotificationPosition, NotificationType } from "../types";

export const getNotificationIcon = (type: NotificationType) =>
  NOTIFICATION_ICON[type] || NOTIFICATION_ICON.info;

export const getNotificationPostion = (position: NotificationPosition) =>
  NOTIFICATION_POSITION[position] || NOTIFICATION_POSITION.topRight;
