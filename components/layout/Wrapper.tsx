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
      <div className="bg-neutral pt-28 lg:pt-32 relative">
        {children}
      </div>
      <Footer />
      <CookieConsent />
    </>
  );
};

export default Wrapper;
