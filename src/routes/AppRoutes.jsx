import { Route, Routes } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";

export default function AppRoutes({ pages, vehicles, setVehicles }) {
  const { Home, Cars, Details, About, Contact, NotFound, Admin } = pages;

  return (
    <Routes>
      <Route
        path="/admin/*"
        element={<Admin vehicles={vehicles} setVehicles={setVehicles} />}
      />
      <Route element={<PublicLayout />}>
        <Route index element={<Home vehicles={vehicles} />} />
        <Route path="cars" element={<Cars vehicles={vehicles} />} />
        <Route
          path="cars/:id"
          element={<Details vehicles={vehicles} />}
        />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound vehicles={vehicles} />} />
      </Route>
    </Routes>
  );
}
