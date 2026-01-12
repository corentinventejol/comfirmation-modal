// Export principal
import EmployeeConfirmationModal from './confirmationModal';

// Export par défaut
export default EmployeeConfirmationModal;

// Export nommé pour compatibilité
export { EmployeeConfirmationModal };

// Export nommé alternatif pour plus de flexibilité
export { EmployeeConfirmationModal as ConfirmationModal };

// Compatibilité CommonJS pour les environnements Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = EmployeeConfirmationModal;
  module.exports.default = EmployeeConfirmationModal;
  module.exports.EmployeeConfirmationModal = EmployeeConfirmationModal;
}