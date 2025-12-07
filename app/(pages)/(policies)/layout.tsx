import Footer from '@components/Footer';
import VisitorTopbar from '@components/VisitorTopbar/VisitorTopbar';

export default function PoliciesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <VisitorTopbar />
      {children}
      <Footer />
    </>
  );
}
