import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="bg-white min-h-screen flex flex-col selection:bg-brand-500 selection:text-white">
      <Header />
      <main className="flex-1 animate-fadeIn">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}