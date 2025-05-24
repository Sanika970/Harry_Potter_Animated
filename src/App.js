import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Slytherin from "./Slytherin/Slytherin";
import Gryffindor from "./pages/Gryffindor/Gryffindor";
import Hufflepuff from "./pages/Hufflepuff/Hufflepuff";
import Ravenclaw from "./pages/Ravenclaw/Ravenclaw";
import LandingAnimation from "./animation/LandingAnimation";
import { motion } from "framer-motion";

function App() {
  // use set to true i.e nimation appears as the app starts.
  const [showLanding, setShowLanding] = useState(true);

  // auto hide landing after few seconds
  // sets time , after 4sec landing page will appear i.e settimeout will be changed to false.

  return (
    <>
      {showLanding ? (
        <LandingAnimation onComplete={() => setShowLanding(false)} />
      ) : (
        //   motion animation for fadding in of site:
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }} // Adjust fade-in speed
        >
          <Router>
            <Navbar />
            <Routes>
              <Route path="/" element={<Slytherin />} />
              <Route path="/gryffindor" element={<Gryffindor />} />

              <Route path="/hufflepuff" element={<Hufflepuff />} />
              <Route path="/ravenclaw" element={<Ravenclaw />} />
            </Routes>
          </Router>
        </motion.div>
      )}
    </>
  );
}

export default App;
