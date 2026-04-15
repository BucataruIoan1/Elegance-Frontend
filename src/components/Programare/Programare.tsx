import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ServiceBox from '../ServiceBox/ServiceBox';
import BackButton from '../shared/BackButton/BackButton';
import './Programare.css';

const services = [
  { id: 1, name: 'Coafură', phone: 'Danuta: 0724 067 874' },
  { id: 2, name: 'Machiaj', phone: 'Gabriela: 0754 603 773' },
];

const Programare: React.FC = () => {
  const [selectedId, setSelectedId] = useState(services[0].id);
  const selected = services.find((s) => s.id === selectedId) ?? services[0];

  return (
    <div className="programare-page">
      <BackButton />
      <div className="programare-container">
        <motion.h1
          className="programare-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Programare
        </motion.h1>

        <motion.p
          className="programare-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Sună-ne la numărul de mai jos pentru a te programa.
        </motion.p>

        <motion.div
          className="service-boxes"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {services.map((s) => (
            <ServiceBox
              key={s.id}
              label={s.name}
              selected={selectedId === s.id}
              onClick={() => setSelectedId(s.id)}
            />
          ))}
        </motion.div>

        <motion.a
          className="programare-phone-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <span className="programare-phone-icon" aria-hidden="true">📞</span>
          <span className="programare-phone-number">{selected.phone}</span>
        </motion.a>
      </div>
    </div>
  );
};

export default Programare;
