"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const themes = [
  {
    id: "adventure",
    title: "Adventure",
    subtitle: "Himalayan Treks & River Rafting",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=2070&auto=format&fit=crop",
    details: "From the towering peaks of the Himalayas to the rushing waters of the Ganges, India offers unparalleled adventures for thrill-seekers."
  },
  {
    id: "spirituality",
    title: "Spirituality",
    subtitle: "Ancient Temples & Serene Ghats",
    image: "https://images.unsplash.com/photo-1534423892321-6950a4a5215e?q=80&w=2070&auto=format&fit=crop",
    details: "Embark on a spiritual journey through ancient temples, sacred rivers, and tranquil monasteries to discover inner peace."
  },
  {
    id: "royalty",
    title: "Royalty",
    subtitle: "Majestic Palaces & Grand Forts",
    image: "https://images.unsplash.com/photo-1547823324-5f9c07b31125?q=80&w=2070&auto=format&fit=crop",
    details: "Step back in time and experience the opulence of India's royal heritage by exploring its magnificent forts and palaces."
  }
];

const ThemeCard = ({ theme, onClick }) => (
  <motion.div
    layoutId={`card-container-${theme.id}`}
    onClick={onClick}
    className="relative h-96 rounded-2xl overflow-hidden cursor-pointer "
  >
    <motion.img
      layoutId={`card-image-${theme.id}`}
      src={theme.image}
      alt={theme.title}
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
    <motion.div layoutId={`card-content-${theme.id}`} className="absolute bottom-6 left-6 text-white">
      <h2 className="text-3xl font-bold">{theme.title}</h2>
      <p className="text-lg">{theme.subtitle}</p>
    </motion.div>
  </motion.div>
);

const ExpandedCard = ({ theme, onClick }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-lg" onClick={onClick}>
    <motion.div
      layoutId={`card-container-${theme.id}`}
      className="relative w-full max-w-4xl h-[80vh] rounded-2xl overflow-hidden bg-gray-800"
    >
      <motion.img
        layoutId={`card-image-${theme.id}`}
        src={theme.image}
        alt={theme.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
      <motion.div layoutId={`card-content-${theme.id}`} className="absolute bottom-10 left-10 text-white">
        <h2 className="text-5xl font-bold mb-2">{theme.title}</h2>
        <p className="text-2xl mb-4">{theme.subtitle}</p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-2xl"
        >
          {theme.details}
        </motion.p>
      </motion.div>
    </motion.div>
  </div>
);

const ThemeExplorer = () => {
  const [selectedTheme, setSelectedTheme] = useState(null);

  return (
    <div className="bg-[#0839A6] py-20 px-4 h-[100vh]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Explore by Theme</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {themes.map(theme => (
            <ThemeCard key={theme.id} theme={theme} onClick={() => setSelectedTheme(theme)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedTheme && (
          <ExpandedCard theme={selectedTheme} onClick={() => setSelectedTheme(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeExplorer;
