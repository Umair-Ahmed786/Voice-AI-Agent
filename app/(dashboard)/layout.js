import DashboardShell from '../../components/shell/DashboardShell';
import { ToastProvider } from '../../components/ui/Toast';

export default function DashboardLayout({ children }) {
  return (
    <ToastProvider>
      <DashboardShell>{children}</DashboardShell>
    </ToastProvider>
  );
}
