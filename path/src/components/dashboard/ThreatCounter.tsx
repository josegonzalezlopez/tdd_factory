import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';

const ThreatCounter = () => {
  const [count, setCount] = useState(0);
  const theme = useTheme();

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  const numberVariants = {
    rest: { opacity: 1 },
    animate: (value: number) => ({
      y: -2,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 26,
        duration: value / 500 + 0.4
      }
    })
  };

  return (
    <div>
      <h2>Amenazas Bloqueadas</h2>
      <motion.div
        initial="rest"
        animate={numberVariants.animate(count)}
        variants={numberVariants}
        style={{ color: theme.palette.error.main }}
      >
        {count}
      </motion.div>
      <div className="trend-indicator">
        <span>+5%</span> en el último minuto
      </div>
    </div>
  );
};

export default ThreatCounter;
