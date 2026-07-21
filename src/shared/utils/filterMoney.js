export function moneyFormated(value) {
  const formatoPesos = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  });

  return formatoPesos.format(value);
}
