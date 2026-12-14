import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const icons = { success: CheckCircle2, info: Info, warning: AlertTriangle };

/** Small notification shown at the bottom of the screen. */
export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  const Icon = icons[toast.type] || Info;

  return (
    <div className={`toast toast--${toast.type}`} role="status" aria-live="polite" key={toast.id}>
      <Icon size={18} />
      <span>{toast.message}</span>
    </div>
  );
}
