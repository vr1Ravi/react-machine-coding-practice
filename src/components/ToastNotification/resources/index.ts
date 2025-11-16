import AlterImg from "../../../assets/alert.png";
import InfoImg from "../../../assets/info.png";
import SuccessImg from "../../../assets/success.png";

export const NOTIFICATION_TYPE = {
  success: "success",
  alert: "alert",
  info: "info",
} as const;

export const NOTIFICATION_POSITION = {
  topRight: "topRight",
  topLeft: "topLeft",
  bottomRight: "bottomRight",
  bottomLeft: "bottomLeft",
} as const;

export const NOTIFICATION_ICON = {
  [NOTIFICATION_TYPE.alert]: AlterImg,
  [NOTIFICATION_TYPE.info]: InfoImg,
  [NOTIFICATION_TYPE.success]: SuccessImg,
};
