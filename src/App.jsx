// import React, { Suspense, useEffect, useState } from "react";
// import { Route, Routes, useLocation } from "react-router-dom";

// import Footer from "./components/layout/footer/Footer";
import Navbar from "./components/layout/navbar/Navbar";

// import PrivateRoute from "./components/PrivateRoute/PrivateRoute";
// import Loader from "./components/loader/Loader";
// import DeleteAdminContent from "./pages/AdminPage/DeleteAdminContent";

// const HomePage = React.lazy(() => import("./pages/homePage/HomePage"));
// const AboutPage = React.lazy(() => import("./pages/aboutPage/AboutPage"));
// const ServicePage = React.lazy(() => import("./pages/ServicePage/ServicePage"));
// const ContactPage = React.lazy(() => import("./pages/ContactPage/ContactPage"));
// const ProjectsPage = React.lazy(
//   () => import("./pages/ProjectsPage/ProjectsPage"),
// );
// const AdminPage = React.lazy(() => import("./pages/AdminPage/AdminPage"));
// const NotFound = React.lazy(() => import("./pages/NotFound/NotFound"));
// const Login = React.lazy(() => import("./components/Auth/Login"));

function App() {
  // const location = useLocation();
  // const [routeLoading, setRouteLoading] = useState(true);

  // useEffect(() => {
  //   setRouteLoading(true);
  //   const t = setTimeout(() => setRouteLoading(false), 1000);
  //   return () => clearTimeout(t);
  // }, [location.pathname]);

  return (
    <div className="overflow-x-hidden">
      <Navbar />

      {/* {routeLoading && <Loader />}

      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <AdminPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/admin/delete"
            element={
              <PrivateRoute>
                <DeleteAdminContent />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense> */}

      {/* <Footer /> */}
    </div>
  );
}

export default App;
