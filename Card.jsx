import { motion } from "framer-motion";

export default function Card({ title }) {
  return (
    <motion.div 
      className="card"
      whileHover={{ scale: 1.08 }}
    >
      <h3>{title}</h3>
      <p>Explore now →</p>
    </motion.div>
  );
}