import TopNav from './TopNav';

export default function DashboardShell({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main" className="skip-link">Skip to main content</a>
      <TopNav />
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        {children}
      </main>
      <footer className="border-t border-slate-200 bg-white py-4">
        <div className="mx-auto max-w-6xl px-4 text-xs text-slate-500">
          Patient Registry · Records are soft-deleted, not destroyed.
        </div>
      </footer>
    </div>
  );
}
