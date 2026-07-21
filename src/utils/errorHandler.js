import { useQuasar } from "quasar";

export class ErrorHandler {
  static handle(error, context = "") {
    const $q = useQuasar();

    const errorMessage = this.getErrorMessage(error);

    console.error(`Error in ${context}:`, error);

    $q.notify({
      type: "negative",
      message: errorMessage,
      position: "top-right",
      timeout: 5000,
      actions: [
        { icon: "close", color: "white", round: true, handler: () => {} },
      ],
    });
  }

  static getErrorMessage(error) {
    if (error.response?.data?.message) {
      return error.response.data.message;
    }

    const statusMessages = {
      400: "Solicitud incorrecta",
      401: "No autorizado",
      403: "Acceso denegado",
      404: "Recurso no encontrado",
      500: "Error interno del servidor",
      503: "Servicio no disponible",
    };

    return statusMessages[error.response?.status] || "Error desconocido";
  }
}
