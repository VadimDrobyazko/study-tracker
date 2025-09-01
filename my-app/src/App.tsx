import React from "react";
import styles from "./App.module.scss";
import { createBrowserRouter, RouterProvider, Route, createRoutesFromElements } from "react-router-dom";
import Layout from "./Layout";
import Schedule from "./pages/Schedule/Schedule";
import Admin from "./pages/Admin/Admin";
import Login from "./pages/Login/Login";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route path="/" element={<Schedule />} />
      <Route path="/schedule" element={<Schedule />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/login" element={<Login />} />
    </Route>
  )
);

const App: React.FC = () => {
  return (
    <div className={styles.app}>
      <RouterProvider router={router} />
    </div>
  )
};

export default App;
