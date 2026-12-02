import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Copyright from './Copyright';

export default function Layout() {
  return (
    <div className="wrapper">
      <Header />
      <Outlet />
      <Footer />
      <Copyright />
    </div>
  );
}
