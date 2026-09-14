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
      <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-28 lg:pt-32 relative 111">
        {children}
      </div>
      <Footer />
      <CookieConsent />
    </>
  );
};

export default Wrapper;
