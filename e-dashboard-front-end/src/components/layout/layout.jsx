import { Outlet } from "react-router-dom";

import "./layout.css";
import Nav from "./nav/nav.jsx";
import Footer from "./Footer.jsx";

const LayoutMain = () => {
  return (
    <div className="layout-container">
      <Nav />
      <main className="layout-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default LayoutMain;
