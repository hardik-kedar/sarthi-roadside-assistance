import Toast from "../ui/Toast";

import { useToastStore } from "../../store/toast-store";

export default function ToastProvider() {
  const {
    message,
    type,
    clearToast,
  } = useToastStore();

  return (
    <Toast
      message={message}
      type={type}
      onClose={clearToast}
    />
  );
}