import React from 'react';
import { motion } from 'framer-motion';
import BackButton from '../shared/BackButton/BackButton';
import './Contact.css';

const Contact: React.FC = () => {
  return (
    <div className="contact-page">
      <BackButton />
      <div className="contact-container">
        <motion.h1
          className="contact-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Contact
        </motion.h1>
        <motion.p
          className="contact-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Ne poți contacta prin telefon sau ne poți vizita la salon.
        </motion.p>

        <motion.div
          className="contact-cards"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <div className="contact-card">
            <div className="contact-card-header">
              <span className="contact-card-icon" aria-hidden="true">📍</span>
              <h2 className="contact-card-title">Adresă</h2>
            </div>
            <div className="contact-card-body">
              <div>Str. Libertatii nr. 10</div>
              <div>Iasi, judetul Iasi</div>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-card-header">
              <span className="contact-card-icon" aria-hidden="true">🕐</span>
              <h2 className="contact-card-title">Program</h2>
            </div>
            <div className="contact-card-body">
              <div>Luni – Vineri: 09:00 – 18:00</div>
              <div>Sâmbătă: 05:00 – 17:00</div>
              <div>Duminică: 05:00 - 17:00</div>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-card-header">
              <span className="contact-card-icon" aria-hidden="true">📞</span>
              <h2 className="contact-card-title">Telefon</h2>
            </div>
            <div className="contact-card-body">
              <div className="contact-link">Danuta: 0724 067 874</div>
              <div className="contact-link">Gabriela: 0754 603 773</div>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-card-header">
              <span className="contact-card-icon" aria-hidden="true">✉️</span>
              <h2 className="contact-card-title">Email</h2>
            </div>
            <div className="contact-card-body">
              <div className="contact-link">neagudanuta11@gmail.com</div>
              <div className="contact-link">gabita.bucataru@gmail.com</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
