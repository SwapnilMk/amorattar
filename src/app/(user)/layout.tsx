import TopBanner from '@/components/layout/Banner/TopBanner';
import TopNavbar from '@/components/layout/Navbar/TopNavbar';
import Footer from '@/components/layout/Footer';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import Providers from './providers';

export default function UserLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScrollProvider>
      <TopBanner />
      <Providers>
        <TopNavbar />
        <main className='min-h-screen'>{children}</main>
      </Providers>
      <Footer />
    </SmoothScrollProvider>
  );
}
