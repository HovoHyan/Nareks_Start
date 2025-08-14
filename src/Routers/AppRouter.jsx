import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "../Pages/Layout/Layout";

const AppRouter = () => {
  return (
    <Routes>
      <Route path={"/"} element={<Layout />}>
        <Route index element={<>Hello</>} />
        <Route path="plans" element={<>Hello</>} />
        <Route path="about" element={<>Hello</>} />
        <Route path="faq" element={<>Hello</>} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
