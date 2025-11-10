import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import FloatingBooking from './FloatingBooking';
import SocialWidgets from './SocialWidgets';

const Layout = () => {
  return (
    <div className="app">
      <Header />
      <main style={{ paddingTop: '80px' }}>
        <Outlet />
      </main>
      <Footer />
      <FloatingBooking />
      <SocialWidgets />
    </div>
  );
};

export default Layout;

