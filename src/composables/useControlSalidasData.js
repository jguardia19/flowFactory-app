import { ref } from "vue";
import { apiGet, apiSend } from "src/core/http/apiRequest";

/**
 * Carga de datos e historial para Control de Salidas.
 */
export function useControlSalidasData() {
  const productos = ref([]);
  const materiaPrima = ref([]);
  const ProductionLines = ref([]);
  const historyWarehouse = ref([]);
  const historyCoil = ref([]);
  const loading = ref(false);

  const getAllPackagings = async () => {
    const data = await apiGet("convertidora/packagings");
    if (data != null) productos.value = data;
  };

  const getAllDataEmpaques = async () => {
    const data = await apiGet("convertidora/packagings");
    if (data != null) {
      productos.value = data.map((item) => {
        item.unit_type_id = item.type;
        return item;
      });
    }
  };

  const getAllMateriaPrima = async () => {
    const data = await apiGet("convertidora/rawMaterialsCoils");
    if (data != null) materiaPrima.value = data;
  };

  const getAllProductionLines = async () => {
    const data = await apiGet("convertidora/productionLinesActives");
    if (data != null) ProductionLines.value = data;
  };

  const getAllHistory = async () => {
    const data = await apiGet("convertidora/historyWarehouse");
    if (data != null) historyWarehouse.value = data;
  };

  const getAllHistoryExtractionCoil = async () => {
    const data = await apiGet("convertidora/historyOutputCoil");
    if (data != null) historyCoil.value = data;
  };

  const loadInitialData = async () => {
    loading.value = true;
    try {
      await Promise.all([
        getAllProductionLines(),
        getAllHistory(),
        getAllPackagings(),
        getAllMateriaPrima(),
        getAllHistoryExtractionCoil(),
      ]);
    } finally {
      loading.value = false;
    }
  };

  const discountInventory = async (payload) => {
    return apiSend("post", "convertidora/discountInventory", payload, {
      successMessage: true,
      rethrow: true,
    });
  };

  const outputCoilMaterial = async (coilId) => {
    return apiSend(
      "post",
      "convertidora/outputCoilMaterial",
      { coil_id: parseInt(coilId, 10) },
      { successMessage: true, rethrow: true }
    );
  };

  const returnCoilMaterial = async (coilId) => {
    return apiSend(
      "post",
      "convertidora/returnCoilMaterial",
      { coil_id: coilId },
      { successMessage: true, rethrow: true }
    );
  };

  return {
    productos,
    materiaPrima,
    ProductionLines,
    historyWarehouse,
    historyCoil,
    loading,
    getAllPackagings,
    getAllDataEmpaques,
    getAllMateriaPrima,
    getAllProductionLines,
    getAllHistory,
    getAllHistoryExtractionCoil,
    loadInitialData,
    discountInventory,
    outputCoilMaterial,
    returnCoilMaterial,
  };
}
