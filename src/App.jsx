import { Suspense, useEffect, useState } from "react";
import Navbar from "./components/layout/navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/homePage/HomePage";
import Loader from "./components/loader/Loader";
import Footer from "./components/layout/footer/Footer";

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
        </Routes>
      </Suspense>

      <Footer />
    </div>
  );
}

export default App;
