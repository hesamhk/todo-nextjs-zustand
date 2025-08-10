"use client";
import { NotificationType } from "@/types/notification.interface";
import { NotificationToastProps } from "./notification.types";
import { ReactNode, useEffect, useState } from "react";
import { useNotificationStore } from "@/stores/notification.store";
import { OctagonAlert, X } from "lucide-react";
import { Progress } from "../progress";

const notificationTypes: Record<NotificationType, string> = {
  success: "bg-success",
  info: "bg-info",
  error: "bg-error",
  warning: "bg-warning",
};

export const NotificationToast: React.FC<NotificationToastProps> = ({
  notification: { id, message, type, duration = 5000 },
}) => {
  const dismissNotification = useNotificationStore(
    (state) => state.dismissNotification
  );
  const [progressValue, setProgressValue] = useState<number>(100);
  useEffect(() => {
    const interval = duration / 100;
    const intervalId = setInterval(() => {
      setProgressValue((oldValue) =>
        Math.max(oldValue - 100 / (duration / interval), 0)
      );
    }, interval);
    return () => clearInterval(intervalId);
  }, [duration]);
  return (
    <div className="notification show-notification">
      <div className="text-sm font-semibold">{message}</div>
      <button
        className="mr-auto hover:cursor-pointer mt-2"
        onClick={() => dismissNotification(id)}
      >
        <X />
      </button>
      <Progress
        className="!absolute bottom-1 left-2 right-2 !w-auto"
        value={progressValue}
        variant={type}
        size="tiny"
      />
    </div>
  );
};
