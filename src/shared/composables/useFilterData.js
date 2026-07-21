import { ref, computed, isRef, watch } from "vue";

export function useFilterData(data, filterKeys = ["code", "name"]) {
  const searchQuery = ref(""); // Input de búsqueda

  // Asegurarse de que data sea un ref (por si recibe un array normal)
  const dataRef = isRef(data) ? data : ref([]);

  // Computed para filtrar dinámicamente los datos
  const filteredData = computed(() => {
    if (!searchQuery.value) return dataRef.value; // Si el input está vacío, mostrar todos los datos

    return dataRef.value.filter((item) =>
      filterKeys.some((key) =>
        String(item[key] || "")
          .toLowerCase()
          .includes(searchQuery.value.toLowerCase())
      )
    );
  });

  // const excedentes = computed(() => {
  //   return dataRef.value.filter((item) => item.amount > 1000);
  // });

  //Detectar cuando la API cargue los datos
  watch(
    data,
    (newData) => {
      dataRef.value = newData || [];
    },
    { deep: true, immediate: true }
  );

  return {
    searchQuery,
    filteredData,
  };
}
