import { ref, reactive } from "vue";

export function useForm(initialState = {}, validationRules = {}) {
  const formData = reactive({ ...initialState });
  const errors = reactive({});
  const isSubmitting = ref(false);
  const isValid = ref(true);

  // Resetear el formulario a su estado inicial
  const resetForm = () => {
    Object.keys(formData).forEach(key => {
      if (Object.prototype.hasOwnProperty.call(initialState, key)) {
        formData[key] = initialState[key];
      } else {
        delete formData[key];
      }
    });
    
    clearErrors();
  };

  // Limpiar todos los errores
  const clearErrors = () => {
    Object.keys(errors).forEach(key => {
      delete errors[key];
    });
    isValid.value = true;
  };

  // Validar un campo específico
  const validateField = (field) => {
    if (!validationRules[field]) return true;
    
    const rules = validationRules[field];
    delete errors[field];
    
    for (const rule of rules) {
      const result = rule(formData[field], formData);
      if (result !== true) {
        errors[field] = result;
        isValid.value = false;
        return false;
      }
    }
    
    return true;
  };

  // Validar todo el formulario
  const validateForm = () => {
    clearErrors();
    isValid.value = true;
    
    for (const field in validationRules) {
      validateField(field);
    }
    
    return isValid.value;
  };

  // Manejar el envío del formulario
  const handleSubmit = async (submitFn) => {
    if (!validateForm()) return false;
    
    isSubmitting.value = true;
    try {
      await submitFn(formData);
      return true;
    } catch (error) {
      // Si el error viene del servidor con formato específico
      if (error.response?.data?.errors) {
        const serverErrors = error.response.data.errors;
        Object.keys(serverErrors).forEach(key => {
          errors[key] = serverErrors[key];
        });
        isValid.value = false;
      }
      return false;
    } finally {
      isSubmitting.value = false;
    }
  };

  return {
    formData,
    errors,
    isSubmitting,
    isValid,
    resetForm,
    clearErrors,
    validateField,
    validateForm,
    handleSubmit
  };
}

// Reglas de validación comunes
export const rules = {
  required: (message = "Este campo es obligatorio") => {
    return (value) => {
      if (value === null || value === undefined || value === "") {
        return message;
      }
      return true;
    };
  },
  
  email: (message = "Email inválido") => {
    return (value) => {
      if (!value) return true;
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(value) ? true : message;
    };
  },
  
  minLength: (min, message = `Debe tener al menos ${min} caracteres`) => {
    return (value) => {
      if (!value) return true;
      return value.length >= min ? true : message;
    };
  },
  
  maxLength: (max, message = `No debe exceder ${max} caracteres`) => {
    return (value) => {
      if (!value) return true;
      return value.length <= max ? true : message;
    };
  },
  
  numeric: (message = "Debe ser un número") => {
    return (value) => {
      if (!value) return true;
      return !isNaN(Number(value)) ? true : message;
    };
  },
  
  sameAs: (field, message = "Los valores no coinciden") => {
    return (value, formData) => {
      return value === formData[field] ? true : message;
    };
  }
};