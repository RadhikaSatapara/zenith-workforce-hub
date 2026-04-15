import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MainLayout from "./layouts/MainLayout";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("auth") === "true";
  });

  const signIn = () => {
    localStorage.setItem("auth", "true");
    setIsLoggedIn(true);
  };

  const signOut = () => {
    localStorage.removeItem("auth");
    setIsLoggedIn(false);
  };

  return (
    <BrowserRouter>
      {/* <Routes>

        <Route
          path="/login"
          element={<Login signIn={signIn} />}
        />

        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate to="/dashboard" />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route element={<MainLayout />}>
          <Route
            path="/dashboard"
            element={
              isLoggedIn ? (
                <Dashboard />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Route>

      </Routes> */}
      <Routes>
        {/* LOGIN */}
        <Route path="/login" element={<Login signIn={signIn} />} />

        {/* REGISTER */}
        <Route path="/register" element={<Register />} />

        {/* ROOT REDIRECT */}
        <Route path="/" element={<Navigate to="/dashboard" />} />

        {/* MAIN LAYOUT WRAPPER */}
        <Route element={<MainLayout />}>
          <Route
            path="/dashboard"
            element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
