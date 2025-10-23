import React from "react";
import { Routes, Route } from "react-router-dom";
import siteRoutes from "./routes/siteRoute";
import SiteLayout from "./layouts/site";

import adminRoutes from "./routes/adminRoute.jsx";
import DashboardLayout from "./pages/backend/dashboard";

export default function App() {
  return (
    <Routes>
      {/* Giao diện frontend */}
      <Route path="/" element={<SiteLayout />}>
        {siteRoutes.map((route, idx) => {
          const Component = route.element; // element là function component
          return (
            <Route
              key={idx}
              index={route.index}
              path={route.path}
              element={<Component />} // render đúng component
            />
          );
        })}
      </Route>

      {/* Giao diện admin */}
      <Route path="/admin" element={<DashboardLayout />}>
        {adminRoutes.map((route, idx) => (
          <Route key={idx} path={route.path} element={route.element} />
        ))}
      </Route>
    </Routes>
  );
}
