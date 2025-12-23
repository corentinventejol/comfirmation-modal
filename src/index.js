// Export principal
import EmployeeConfirmationModal from './confirmationModal.jsx';

// Export par défaut
export default EmployeeConfirmationModal;

// Export nommé pour compatibilité
export { EmployeeConfirmationModal };

// Export nommé alternatif pour plus de flexibilité
export { EmployeeConfirmationModal as ConfirmationModal };

// Export du CSS (optionnel, pour les bundlers qui le supportent)
export { default as ConfirmationModalStyles } from './confirmationModal.css';

// Compatibilité CommonJS pour les environnements Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = EmployeeConfirmationModal;
  module.exports.default = EmployeeConfirmationModal;
  module.exports.EmployeeConfirmationModal = EmployeeConfirmationModal;
}