import { useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import { Home } from "../pages/Home";
import { Register } from "../pages/Register";
import { Login } from "../pages/Login";
import { ProtectedRoutes } from "./components/ProtectedRoutes";
import { Dashboard } from "../pages/Dashboard";
import { AdminRoutes } from "./components/AdminRoutes";
import { AdminDashboard } from "../pages/AdminDashboard";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route
          path="/home"
          element={
            <ProtectedRoutes>
              <Dashboard />
            </ProtectedRoutes>
          }
        ></Route>

        <Route
          path="/admindash"
          element={
            <AdminRoutes>
              <AdminDashboard />
            </AdminRoutes>
          }
        ></Route>

        <Route path="/login" element={<Login />}></Route>
      </Routes>
    </div>
  );
}

export default App;
