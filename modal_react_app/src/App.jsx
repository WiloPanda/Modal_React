import React, { useState } from 'react';
import Modal from './Components/Modal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="App" style={{ padding: "50px", textAlign: "center" }}>
      <h1>Test de ma librairie Modal</h1>

      <button onClick={openModal} style={{ padding: "10px 20px", fontSize: "16px" }}>
        Ouvrir la modale
      </button>

      {/* Utilisation du composant Modal */}
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h2>Employee Created!</h2>
        <p>L'employé a été créé avec succès.</p>
        <br />
        <button onClick={closeModal}>Fermer</button>
      </Modal>
    </div>
  );
}

export default App;