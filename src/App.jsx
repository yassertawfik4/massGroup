import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "./components/layout/navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/homePage/HomePage";
import Loader from "./components/loader/Loader";
import Footer from "./components/layout/footer/Footer";
import AboutPage from "./pages/aboutPage/AboutPage";
import ServicePage from "./pages/servicePage/ServicePage";
import ProjectsPage from "./pages/ProjectsPage/ProjectsPage";

const ContactPage = lazy(() => import("./pages/ContactPage/ContactPage"));

function App() {
  // const location = useLocation();
  const [routeLoading, setRouteLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setRouteLoading(false), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="overflow-x-hidden">
      <Navbar />

      {routeLoading && <Loader />}

      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Suspense>

      <Footer />
    </div>
  );
}

export default App;
