import React from 'react';
import ReactDOM from 'react-dom/client';
import EmployeeConfirmationModal from './confirmationModal.jsx';

// Exemple d'utilisation du modal
function App() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [employee, setEmployee] = React.useState({
    firstName: 'Jean',
    lastName: 'Dupont'
  });

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Demo - Modal de Confirmation d'Employé</h1>
      
      <button 
        onClick={openModal}
        style={{
          backgroundColor: '#4F46E5',
          color: 'white',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        Créer un employé
      </button>

      <EmployeeConfirmationModal
        isOpen={isModalOpen}
        onClose={closeModal}
        employee={employee}
        title="Employé créé avec succès !"
      />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);