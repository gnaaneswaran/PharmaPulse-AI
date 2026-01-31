import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-screen flex-col bg-gradient-to-b from-[#F8FAFF] to-[#EEF2FF]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
