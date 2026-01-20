import React from 'react';
import '../Components/modal.scss';

/**
 * Composant Modal
 * * @param {boolean} isOpen - Détermine si la modale est visible ou non
 * @param {function} onClose - Fonction appelée lors du clic sur le bouton de fermeture ou l'overlay
 * @param {ReactNode} children - Le contenu à afficher à l'intérieur de la modale
 * @returns {JSX.Element|null} Le composant Modal ou null si fermé
 */
export const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-wrapper" onClick={handleContentClick}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          X
        </button>
        <div className="modal-content">
          {children}
        </div>
      </div>
    </div>
  );
};