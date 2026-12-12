import ConsentGatedScripts from './ConsentGatedScripts';
import CookieConsent from './CookieConsent';
import Footer from './footer';
import Header from './header';

interface WrapperProps {
  children: React.ReactNode;
}
const Wrapper: React.FC<WrapperProps> = ({ children }) => {
  return (
    <>
      <Header />
      <div className="bg-neutral pt-16 relative">{children}</div>
      <Footer />
      <CookieConsent />
      <ConsentGatedScripts />
    </>
  );
};

export default Wrapper;
