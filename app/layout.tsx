import type { Metadata } from 'next';
import './globals.css';
import { Sidebar } from '@/components/Sidebar';

export const metadata: Metadata = {
  title: 'Settle Canada - Admin Dashboard',
  description: 'Template-driven content & operations management for Settle Canada',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="bg-[#F4F4F5] text-[#123332] h-full flex overflow-hidden antialiased font-sans">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto bg-[#F4F4F5]">
          {children}
        </div>
      </body>
    </html>
  );
}
