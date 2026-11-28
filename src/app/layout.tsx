import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '🎰 استميشن الملوك | Royal Estimation',
  description: 'تحدي استميشن الكوتشينة المصرية الكلاسيكي، حساب الكول والرهان الذكي وشراكة 4 لاعبين',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased min-h-screen bg-[#031020] text-slate-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
