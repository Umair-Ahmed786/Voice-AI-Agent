import './globals.css';
import VapiCallButton from '../components/ui/VapiCallButton'

export const metadata = {
  title: 'Patient Registry',
  description: 'Manage patient registrations and records.',
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen">
        {children}
          <VapiCallButton />
      </body>
    </html>
  );
}
