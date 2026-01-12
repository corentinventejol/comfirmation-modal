import { useEffect } from 'react';
// Note: Le CSS doit être importé manuellement par l'utilisateur du package
// import './confirmationModal.css'

/**
 * Modal de confirmation pour création d'employé
 * @param {Object} props
 * @param {boolean} props.isOpen - État d'ouverture du modal
 * @param {Function} props.onClose - Fonction de fermeture
 * @param {Object} props.employee - Données de l'employé créé (optionnel si employeeName est fourni)
 * @param {string} props.employeeName - Nom complet de l'employé (alternative à employee.firstName/lastName)
 * @param {string} props.title - Titre personnalisé (optionnel)
 * @param {string} props.message - Message personnalisé (optionnel)
 * @param {React.ReactNode} props.children - Contenu personnalisé (optionnel)
 * @param {string} props.className - Classes CSS additionnelles
 */
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
function EmployeeConfirmationModal({
  isOpen = false,
  onClose,
  employee = {},
  employeeName,
  title = "Employé créé avec succès !",
  message,
  children,
  className = ''
}) {
  // Gestion de la touche Échap et scroll
  useEffect(() => {
    const handleEscape = event => {
      if (event.key === 'Escape' && isOpen && onClose) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';

      // Focus sur le modal pour l'accessibilité
      const modalElement = document.querySelector('.modal-content');
      if (modalElement) {
        modalElement.focus();
      }
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  const handleOverlayClick = e => {
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };
  return /*#__PURE__*/_jsx("div", {
    className: "modal-overlay",
    onClick: handleOverlayClick,
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "modal-title",
    children: /*#__PURE__*/_jsxs("div", {
      className: `modal-content ${className}`,
      onClick: e => e.stopPropagation(),
      tabIndex: -1,
      children: [/*#__PURE__*/_jsxs("div", {
        className: "modal-header",
        children: [/*#__PURE__*/_jsx("h2", {
          id: "modal-title",
          children: title
        }), /*#__PURE__*/_jsx("button", {
          className: "modal-close",
          onClick: onClose,
          "aria-label": "Fermer le modal",
          type: "button",
          children: "\xD7"
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "modal-body",
        children: children || /*#__PURE__*/_jsx("p", {
          children: message || /*#__PURE__*/_jsxs(_Fragment, {
            children: ["L'employ\xE9 ", /*#__PURE__*/_jsx("strong", {
              children: employeeName || `${employee.firstName} ${employee.lastName}`
            }), " a \xE9t\xE9 ajout\xE9 avec succ\xE8s."]
          })
        })
      })]
    })
  });
}
export default EmployeeConfirmationModal;