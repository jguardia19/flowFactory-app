export function dateFormate(value) {
  // var fechaHoraAruba = new Date().toLocaleString('es-MX', {timeZone: 'America/México'});
  let today = new Date(value);
  const formattedDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return formattedDate;
}

export function timeDifference(value) {
  let opciones = {
    timeZone: "America/Mexico_City",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  };

  const fechaActual = new Date();
  fechaActual.setSeconds(0, 0); // Eliminar milisegundos y segundos

  var fechaInicial = new Date(value);
  fechaInicial.setSeconds(0, 0); // Eliminar milisegundos y segundos

  // Calcular la diferencia en milisegundos
  var diferenciaEnMilisegundos = fechaActual - fechaInicial;

  // Convertir la diferencia a días, horas y minutos
  var dias = Math.floor(diferenciaEnMilisegundos / (1000 * 60 * 60 * 24));
  var horas = Math.floor(
    (diferenciaEnMilisegundos % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  var minutos = Math.floor(
    (diferenciaEnMilisegundos % (1000 * 60 * 60)) / (1000 * 60)
  );

  if (dias > 0) {
    return `${dias} día(s)`;
  } else if (horas > 0) {
    return `${horas} hora(s)`;
  } else {
    return `${minutos} minuto(s)`;
  }
}
