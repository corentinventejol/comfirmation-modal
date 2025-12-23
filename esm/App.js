import React from 'react';
import ReactDOM from 'react-dom/client';
import EmployeeConfirmationModal from './confirmationModal.jsx';

// Exemple d'utilisation du modal
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function App() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [employee, setEmployee] = React.useState({
    firstName: 'Jean',
    lastName: 'Dupont'
  });
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  return /*#__PURE__*/_jsxs("div", {
    style: {
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    },
    children: [/*#__PURE__*/_jsx("h1", {
      children: "Demo - Modal de Confirmation d'Employ\xE9"
    }), /*#__PURE__*/_jsx("button", {
      onClick: openModal,
      style: {
        backgroundColor: '#4F46E5',
        color: 'white',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px'
      },
      children: "Cr\xE9er un employ\xE9"
    }), /*#__PURE__*/_jsx(EmployeeConfirmationModal, {
      isOpen: isModalOpen,
      onClose: closeModal,
      employee: employee,
      title: "Employ\xE9 cr\xE9\xE9 avec succ\xE8s !"
    })]
  });
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/_jsx(App, {}));