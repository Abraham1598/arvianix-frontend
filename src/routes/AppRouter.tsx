import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "../pages/Home";
import Store from "../pages/Store";

import PcServices from "../pages/services/PcServices";
import NotebookServices from "../pages/services/NotebookServices";
import MobileServices from "../pages/services/MobileServices";

import PageLoader from "../components/PageLoader";

export default function AppRouter() {

  const location = useLocation();

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 900);

    return () => clearTimeout(timer);

  }, [location.pathname]);

  return (
    <>
      <PageLoader isLoading={loading} />

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* NOTEBOOKS */}
        <Route
          path="/services/notebooks"
          element={<NotebookServices />}
        />

        {/* PCS */}
        <Route
          path="/pc"
          element={<PcServices />}
        />

        {/* MOBILE */}
        <Route
          path="/mobile"
          element={<MobileServices />}
        />

        {/* STORE */}
        <Route
          path="/store"
          element={<Store />}
        />

      </Routes>
    </>
  );
}