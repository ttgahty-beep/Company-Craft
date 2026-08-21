import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'CompanyCraft — 2D Business Management Simulation Game',
  description: 'Build and run a company from scratch with interactive 2D office simulation, hiring, task boards, and AI advisor.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
