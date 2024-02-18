import Footer from '@components/Footer';
import Topbar from '@components/Topbar';

export default function PoliciesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Topbar />
      {children}
      <Footer />
    </>
  );
}
