import { Route, Routes } from "react-router-dom";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import ScrollToTop from "../helpers/scrollToTop";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Home from "../pages/Home";
import Packages from "../pages/Packages";
import Pricing from "../pages/Pricing";
import ServiceAreas from "../pages/ServiceAreas";

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<About />} path="/about" />
          <Route element={<Packages />} path="/packages" />
          <Route element={<Pricing />} path="/pricing" />
          <Route element={<ServiceAreas />} path="/service-areas" />
          <Route element={<Contact />} path="/contact" />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default AppRoutes;
