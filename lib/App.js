"use strict";

var _react = _interopRequireDefault(require("react"));
var _client = _interopRequireDefault(require("react-dom/client"));
var _confirmationModal = _interopRequireDefault(require("./confirmationModal.jsx"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// Exemple d'utilisation du modal
function App() {
  const [isModalOpen, setIsModalOpen] = _react.default.useState(false);
  const [employee, setEmployee] = _react.default.useState({
    firstName: 'Jean',
    lastName: 'Dupont'
  });
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    style: {
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    },
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h1", {
      children: "Demo - Modal de Confirmation d'Employ\xE9"
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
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
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_confirmationModal.default, {
      isOpen: isModalOpen,
      onClose: closeModal,
      employee: employee,
      title: "Employ\xE9 cr\xE9\xE9 avec succ\xE8s !"
    })]
  });
}
const root = _client.default.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/(0, _jsxRuntime.jsx)(App, {}));