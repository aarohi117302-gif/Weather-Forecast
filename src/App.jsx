
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

import "./App.css";

function App() {

  // Save and load temperature preference
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("temperatureUnit") || "C";
  });

  // Save preference whenever temperature unit changes
  useEffect(() => {
    localStorage.setItem("temperatureUnit", unit);
  }, [unit]);

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              unit={unit}
              setUnit={setUnit}
            />
          }
        />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
