import React from "react";
import { Outlet } from "react-router-dom";
import Header from './components/Header/Header.tsx';
import Footer from './components/Footer/Footer.tsx';

const Layout: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
