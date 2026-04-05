import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [showCards, setShowCards] = useState(false);

  return (
    <div className="home-container">
      {/* HERO */}
      <div className="hero">
        <div className="hero-content">
        <h1>Build Your Digital Future</h1>
        <p>Learn in-demand skills and grow your career with TechSphere.</p>
        <button className="btn" onClick={() => setShowCards(true)}>
          Get Started
        </button>
      </div>
      </div>
      {/* CARDS: only show after button click */}
      <AnimatePresence>
        {showCards && (
          <motion.div
            className="cards-section"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="big-card"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h2>Courses</h2>
              <p>Web Development, Design & more</p>
              <Link to="/courses">
                <button className="btn">Get Started</button>
              </Link>
            </motion.div>

            <motion.div
              className="big-card"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: 0.2 }}
            >
              <h2>Services</h2>
              <p>Websites, Apps & Digital Solutions</p>
              <Link to="/services">
                <button className="btn">Get Started</button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}