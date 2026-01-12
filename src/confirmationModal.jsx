import { useEffect } from 'react'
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
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen && onClose) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
      
      // Focus sur le modal pour l'accessibilité
      const modalElement = document.querySelector('.modal-content')
      if (modalElement) {
        modalElement.focus()
      }
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && onClose) {
      onClose()
    }
  }

  return (
    <div 
      className="modal-overlay" 
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className={`modal-content ${className}`} 
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        <div className="modal-header">
          <h2 id="modal-title">{title}</h2>
          <button 
            className="modal-close" 
            onClick={onClose}
            aria-label="Fermer le modal"
            type="button"
          >
            &times;
          </button>
        </div>
        <div className="modal-body">
          {children || (
            <p>
              {message || (
                <>
                  L'employé <strong>{employeeName || `${employee.firstName} ${employee.lastName}`}</strong> a été ajouté avec succès.
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default EmployeeConfirmationModal