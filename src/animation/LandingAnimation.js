import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./LandingAnimation.css";

// Animation before revealing the main page:

const LandingAnimation = ({ onComplete }) => {
  // to make the transition smooth
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000); // wait 3s before fading out

    return () => clearTimeout(timer);
  }, []);

  // After fadeout 1s, call onComplete
  useEffect(() => {
    if (!isVisible) {
      const done = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(done);
    }
  }, [isVisible, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="landing-container"
          style={{
            backgroundImage: "url('/hogwarts.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100vh",
            width: "100vw",
          }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="hogwarts-text"
          >
            Welcome to Hogwarts
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LandingAnimation;
