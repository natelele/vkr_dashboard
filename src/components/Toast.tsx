import { CheckCircle2 } from "lucide-react";

interface ToastProps {
  message: string | null;
}

export const Toast = ({ message }: ToastProps) => {
  if (!message) {
    return null;
  }

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex max-w-[320px] items-center gap-3 rounded-lg border border-emerald-200 bg-white px-4 py-3 text-sm font-semibold text-ink shadow-soft"
      role="status"
      aria-live="polite"
    >
      <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
      {message}
    </div>
  );
};
