import { useEffect, useState } from "react";
import { XIcon } from "../../../public/Icons";

type ToastType = "success" | "error" | "info" | "warning";

interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;
  onClose?: () => void;
  closable?: boolean;
}

const typeStyles: Record<ToastType, string> = {
  success: "bg-green-600",
  error: "bg-red-600",
  info: "bg-blue-600",
  warning: "bg-yellow-500 text-black",
};

const Toast: React.FC<ToastProps> = ({
  message,
  type = "info",
  duration = 3000,
  onClose,
  closable = false,
}) => {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!duration) return;

    const timer = setTimeout(() => {
      setClosing(true);
      setTimeout(() => onClose?.(), 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => onClose?.(), 300);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div
        className={`
          ${typeStyles[type]}
          px-4 py-3 rounded shadow-lg min-w-60
          transition-all duration-300 ease-out
          ${closing ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}
        `}
      >
        <div className="flex items-center justify-between gap-3">
          <span>{message}</span>

          {closable && (
            <button
              onClick={handleClose}
              className="text-white/80 hover:text-white"
            >
              <XIcon />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Toast;
