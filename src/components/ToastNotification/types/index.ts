import type { NOTIFICATION_TYPE, NOTIFICATION_POSITION } from "../resources";

export type NotificationType =
  (typeof NOTIFICATION_TYPE)[keyof typeof NOTIFICATION_TYPE];

export type NotificationPosition =
  (typeof NOTIFICATION_POSITION)[keyof typeof NOTIFICATION_POSITION];
