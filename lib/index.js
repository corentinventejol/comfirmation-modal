"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "ConfirmationModal", {
  enumerable: true,
  get: function () {
    return _confirmationModal.default;
  }
});
Object.defineProperty(exports, "ConfirmationModalStyles", {
  enumerable: true,
  get: function () {
    return _confirmationModal2.default;
  }
});
Object.defineProperty(exports, "EmployeeConfirmationModal", {
  enumerable: true,
  get: function () {
    return _confirmationModal.default;
  }
});
exports.default = void 0;
var _confirmationModal = _interopRequireDefault(require("./confirmationModal.jsx"));
var _confirmationModal2 = _interopRequireDefault(require("./confirmationModal.css"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// Export principal
// Export par défaut
var _default = exports.default = _confirmationModal.default; // Export nommé pour compatibilité
// Export nommé alternatif pour plus de flexibilité
// Export du CSS (optionnel, pour les bundlers qui le supportent)
// Compatibilité CommonJS pour les environnements Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = _confirmationModal.default;
  module.exports.default = _confirmationModal.default;
  module.exports.EmployeeConfirmationModal = _confirmationModal.default;
}