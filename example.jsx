import React, { useState } from 'react';
import EmployeeConfirmationModal from 'employee-confirmation-modal';

function ExampleUsage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const handleCreateEmployee = () => {
    // Logique de création d'employé ici
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <button onClick={handleCreateEmployee}>
        Créer un employé
      </button>
      
      {/* Utilisation avec employeeName */}
      <EmployeeConfirmationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        employeeName="Jean Dupont"
      />
      
      {/* Ou utilisation avec l'objet employee */}
      <EmployeeConfirmationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        employee={{ firstName: "Marie", lastName: "Martin" }}
      />
      
      {/* Utilisation avec message personnalisé */}
      <EmployeeConfirmationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        employeeName="Pierre Durand"
        title="Succès !"
        message="L'employé a été créé avec succès dans le système."
      />
    </div>
  );
}

export default ExampleUsage;