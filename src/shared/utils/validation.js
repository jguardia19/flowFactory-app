export const validationRules = {
  required: (val) => !!val || "Este campo es requerido",
  email: (val) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(val) || "Email inválido";
  },
  minLength: (min) => (val) =>
    (val && val.length >= min) || `Mínimo ${min} caracteres`,
  maxLength: (max) => (val) =>
    (val && val.length <= max) || `Máximo ${max} caracteres`,
  numeric: (val) => !isNaN(val) || "Debe ser un número",
  positive: (val) => val > 0 || "Debe ser mayor a 0",
};

export function createValidator(rules) {
  return (value) => {
    for (const rule of rules) {
      const result = rule(value);
      if (result !== true) {
        return result;
      }
    }
    return true;
  };
}
