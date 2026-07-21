<template>
  <q-page padding class="bg-grey-2">
    <modal-discount-product :modal="modal_add" :datos="modelAdd" :LineProduction="ProductionLines" :producto="product"
      :tipo="type" @close="closeModal" @save="DiscountProduct"></modal-discount-product>

    <modal-confirm-return :modal="modal_confirm_return" :code="codeReturn" @close="closeModalReturn"
      @return="returnCoil()"></modal-confirm-return>

    <!-- Modal de escaneo -->
    <q-dialog v-model="modal_scanner" persistent>
      <q-card style="width: 400px; max-width: 90vw">
        <q-card-section class="bg-secondary text-white text-center">
          <div class="text-h6">
            <q-icon name="mdi-qrcode-scan" class="q-mr-sm" />
            ESCANEANDO BOBINA
          </div>
        </q-card-section>

        <q-card-section class="text-center q-pa-xl">
          <!-- GIF de escaneo -->
          <div class="scanner-animation q-mb-lg">
            <img src="../../assets/barcode-scan.gif" alt="Escaneando..." style="width: 120px; height: 120px;" />
          </div>

          <div class="text-h6 text-grey-8 q-mb-md">
            Escaneando código...
          </div>

          <div class="text-body2 text-grey-6 q-mb-lg">
            Apunte el lector al codigo de barra de la bobina
          </div>

          <!-- Input oculto para capturar el escaneo -->
          <q-input id="scanner-input" v-model="codigo" ref="scannerInput" @keyup.enter="procesarEscaneo"
            style="position: absolute; left: -9999px; opacity: 0;" autofocus />

          <!-- Indicador de estado -->
          <div class="scanner-status">
            <q-linear-progress indeterminate color="secondary" class="q-mb-md" />
            <div class="text-caption text-grey-6">
              Esperando código...
            </div>
          </div>
        </q-card-section>

        <q-card-actions align="center" class="q-pb-lg">
          <q-btn flat label="Cancelar" color="negative" icon="mdi-close" @click="cerrarScanner" />
          <q-btn label="Ingresar Manual" color="secondary" icon="mdi-keyboard" @click="abrirInputManual" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Modal para input manual -->
    <q-dialog v-model="modal_input_manual" persistent>
      <q-card style="width: 400px; max-width: 90vw">
        <q-card-section class="bg-secondary text-white">
          <div class="text-h6">
            <q-icon name="mdi-keyboard" class="q-mr-sm" />
            INGRESO MANUAL
          </div>
        </q-card-section>

        <q-card-section>
          <q-input v-model="codigoManual" label="Código de la bobina" outlined autofocus
            @keyup.enter="procesarCodigoManual" placeholder="Ej: 12345-BOBINA">
            <template v-slot:prepend>
              <q-icon name="mdi-qrcode" />
            </template>
          </q-input>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="negative" @click="cerrarInputManual" />
          <q-btn label="Procesar" color="secondary" icon="mdi-check" :disabled="!codigoManual"
            @click="procesarCodigoManual" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <div class="row q-col-gutter-md">
      <!-- Tarjeta de selección de tipo de producto -->
      <div class="col-12 col-lg-9 col-md-8 col-sm-12">
        <q-card class="product-type-card">
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-package-variant-closed" size="28px" class="q-mr-sm text-secondary" />
              Seleccionar tipo de producto
            </div>

            <div class="row q-col-gutter-md justify-center">
              <div class="col-6 col-md-5 col-sm-6">
                <div class="product-type-item" :class="{ 'product-type-selected': productSelect === 2 }"
                  @click="selectedType(2)">
                  <q-icon color="positive" class="product-type-indicator" name="mdi-check-circle"
                    v-if="productSelect === 2"></q-icon>
                  <q-icon name="mdi-checkbox-multiple-blank-circle" size="32px"></q-icon>
                  <div class="product-type-label">Materia Prima</div>
                </div>
              </div>

              <div class="col-6 col-md-5 col-sm-6">
                <div class="product-type-item" :class="{ 'product-type-selected': productSelect === 1 }"
                  @click="selectedType(1)">
                  <q-icon color="positive" class="product-type-indicator" name="mdi-check-circle"
                    v-if="productSelect === 1"></q-icon>
                  <q-icon name="mdi-package-variant" size="32px"></q-icon>
                  <div class="product-type-label">Empaques/Cajas</div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- Contenido según el tipo seleccionado -->
        <q-card v-if="productSelect !== null" class="q-mt-md content-card">
          <q-card-section>
            <!-- Scanner para Materia Prima -->
            <div v-if="productSelect === 2" class="scanner-section q-mb-md">
              <div class="text-subtitle1 q-mb-sm">
                <q-icon name="mdi-barcode-scan" size="24px" class="q-mr-sm text-secondary" />
                Escanear código de bobina
              </div>

              <div class="row q-col-gutter-sm items-center">
                <div class="col-auto">
                  <q-btn color="secondary" icon="mdi-qrcode-scan" label="Escanear Bobina" @click="activeScanner"
                    class="scanner-btn" />
                </div>

                <div class="col">
                  <input outlined dense bg-color="white" id="scanner" v-model="codigo" style="opacity: 0"
                    placeholder="Escanee o ingrese el código" @keypress.enter="escaneando()" class="scanner-input" />
                </div>
              </div>
            </div>

            <!-- Contenedor de productos -->
            <div class="text-subtitle1 q-mb-sm">
              <q-icon :name="productSelect === 2 ? 'mdi-roll-paper' : 'mdi-package-variant'
                " size="24px" class="q-mr-sm text-secondary" />
              {{
                productSelect === 2
                  ? "Inventario de Bobinas"
                  : "Inventario de Empaques"
              }}
              <q-chip color="secondary" text-color="white" class="q-ml-sm">
                {{
                  productSelect === 2 ? materiaPrima.length : productos.length
                }}
              </q-chip>
            </div>

            <!-- Mensaje cuando no hay productos -->
            <div v-if="
              (productSelect === 2 && materiaPrima.length === 0) ||
              (productSelect === 1 && productos.length === 0)
            " class="empty-state">
              <q-icon :name="productSelect === 2
                ? 'mdi-roll-off'
                : 'mdi-package-variant-closed-remove'
                " size="64px" color="grey-5" />
              <div class="text-subtitle1 text-grey-7 q-mt-md">
                No hay
                {{ productSelect === 2 ? "bobinas" : "empaques" }} disponibles
              </div>
            </div>

            <!-- Lista de Materia Prima -->
            <div v-else-if="productSelect === 2" class="products-container">
              <item-material-bobina v-for="bobina in materiaPrima" :key="bobina.id" :data="bobina" class="product-item"
                @click="selectedItem(bobina)"></item-material-bobina>
            </div>

            <!-- Lista de Empaques -->
            <div v-else-if="productSelect === 1" class="products-container">
              <item-packaging v-for="prod of productos" :key="prod.id" :data="prod"
                @click="selectedProduct(prod)"></item-packaging>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Panel de historial -->
      <div class="col-12 col-lg-3 col-md-4 col-sm-12">
        <q-card class="history-card">
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-history" size="28px" class="q-mr-sm text-secondary" />
              Historial de traslados
            </div>

            <!-- Tabs de historial -->
            <div class="history-tabs">
              <div class="history-tab" :class="{ 'history-tab-active': historySelect === 1 }" @click="selectedTab(1)">
                <q-icon name="mdi-checkbox-multiple-blank-circle" size="18px" class="q-mr-xs"></q-icon>
                Materia Prima
              </div>
              <div class="history-tab" :class="{ 'history-tab-active': historySelect === 2 }" @click="selectedTab(2)">
                <q-icon name="mdi-package-variant" size="18px" class="q-mr-xs"></q-icon>
                Empaques/Cajas
              </div>
            </div>

            <!-- Buscador para historial de empaques -->
            <div v-if="historySelect === 2" class="q-mt-md">
              <q-input label="Buscar en historial" outlined dense v-model="searchQuery">
                <template v-slot:prepend>
                  <q-icon name="mdi-magnify" color="secondary" />
                </template>
                <template v-slot:append>
                  <q-icon name="close" @click="searchQuery = ''" class="cursor-pointer" />
                </template>
              </q-input>
            </div>

            <!-- Contenido del historial -->
            <div v-if="historySelect === 1" class="history-content q-mt-md">
              <!-- Contenido para materia prima -->
              <div class="empty-state" v-if="historyCoil.length === 0">
                <q-icon name="mdi-history" size="64px" color="grey-5" />
                <div class="text-subtitle1 text-grey-7 q-mt-md">
                  No hay historial de materia prima
                </div>
              </div>
              <div v-else class="history-items">
                <div class="history-item" v-for="hist of historyCoil" :key="hist.id_history">
                  <div class="history-item-header">
                    <div class="history-item-code">
                      <q-icon name="mdi-barcode" size="16px" class="q-mr-xs"></q-icon>
                      {{ hist.code }}
                    </div>
                    <q-badge color="secondary" class="history-item-id">
                      #{{ hist.id_history }}
                    </q-badge>
                  </div>

                  <div class="history-item-body">
                    <div class="history-item-specs">
                      <div class="spec-item">
                        <q-icon name="mdi-weight-kilogram" size="16px" color="primary"></q-icon>
                        <span>{{ hist.weight }} kg</span>
                      </div>
                      <div class="spec-item">
                        <q-icon name="mdi-arrow-expand-horizontal" size="16px" color="primary"></q-icon>
                        <span>{{ hist.wide }} cm</span>
                      </div>
                      <div class="spec-item">
                        <q-icon name="mdi-disc" size="16px" color="primary"></q-icon>
                        <span>{{ hist.caliber }}</span>
                      </div>
                      <div class="spec-item">
                        <q-icon name="mdi-layers" size="16px" color="primary"></q-icon>
                        <span>{{ hist.layer }} capas</span>
                      </div>
                    </div>

                    <div class="history-item-container">
                      <q-icon name="mdi-truck-cargo-container" size="16px" class="q-mr-xs"></q-icon>
                      Contenedor: {{ hist.num_container }}
                    </div>
                  </div>

                  <div class="history-item-footer">
                    <div class="history-item-date" v-if="hist.action === 'extracted'">
                      <q-icon name="mdi-calendar-clock" size="16px" class="q-mr-xs"></q-icon>
                      Extracción: {{ formatDate(hist.extraction_at) }}
                    </div>
                    <div class="history-item-date" v-if="hist.action === 'return'">
                      <q-icon name="mdi-calendar-clock" size="16px" class="q-mr-xs"></q-icon>
                      Retorno: {{ formatDate(hist.return_at) }}
                    </div>
                    <div class="history-item-actions">
                      <q-chip dense outline :color="hist.action === 'extracted' ? 'positive' : 'warning'"
                        class="history-item-status">
                        {{ hist.action === "extracted" ? "Extraído" : "Retornada" }}
                      </q-chip>

                      <q-btn v-if="hist.action === 'extracted'" round flat dense color="primary" icon="mdi-undo-variant"
                        class="return-btn q-ml-sm" @click="confirmReturnCoil(hist)">
                        <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                          Retornar bobina al inventario
                        </q-tooltip>
                      </q-btn>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div v-else-if="historySelect === 2" class="history-content q-mt-md">
              <!-- Contenido para empaques -->
              <div class="empty-state" v-if="filteredData.length === 0">
                <q-icon name="mdi-history" size="64px" color="grey-5" />
                <div class="text-subtitle1 text-grey-7 q-mt-md">
                  No hay historial de empaques
                </div>
              </div>
              <div v-else class="history-items">
                <!-- Item de historial de empaques -->
                <item-history-packaging v-for="hist of filteredData" :key="hist.id"
                  :hist="hist"></item-history-packaging>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, reactive, ref, nextTick } from "vue";
import { api } from "src/boot/axios";
import { useQuasar } from "quasar";

// Inicializar Quasar para diálogos
const $q = useQuasar();

import { dateFormate } from "src/filterDate";

//import store
import { useNotificationAppStore } from "src/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import components
import modalDiscountProduct from "src/components/ControlSalidas/modalDiscountProduct.vue";
import itemMaterialBobina from "src/components/MateriaPrima/itemMaterialBobina.vue";
import itemPackaging from "src/components/BolsasEmpaques/itemPackaging.vue";
import itemHistoryPackaging from "src/components/ControlSalidas/itemHistoryPackaging.vue";
import modalConfirmReturn from "src/components/ControlSalidas/modalConfirmReturn.vue";
//import composables
import { useFilterData } from "src/composables/useFilterData";

onMounted(async () => {
  try {
    productSelect.value = null;
    await Promise.all([
      getAllProductionLines(),
      getAllHistory(),
      getAllPackagings(),
      getAllMateriaPrima(),
      getAllHistoryExtractionCoil(),
    ]);
  } catch (e) {
    console.log(e);
  }
});

let historyWarehouse = ref([]);

const { searchQuery, filteredData } = useFilterData(historyWarehouse, [
  "name",
  "name_material",
  "code_material",
  "name_package",
  "code_package",
  "producto",
]);

const selectedType = (opcion) => {
  productSelect.value = opcion;
};

let productos = ref([]);
const productSelect = ref(null);
const getAllPackagings = async () => {
  try {
    const response = await api.get(`convertidora/packagings`);
    if (response.status == 200 || response.status == 201) {
      productos.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const scanner = ref(false);
let materiaPrima = ref([]);
const getAllMateriaPrima = async () => {
  try {
    const response = await api.get(`convertidora/rawMaterialsCoils`);
    if (response.status == 200 || response.status == 201) {
      materiaPrima.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const activeScanner = () => {
  modal_scanner.value = true;
  codigo.value = "";
  // Enfocar el input oculto después de que el modal se abra
  nextTick(() => {
    if (scannerInput.value) {
      scannerInput.value.focus();
    }
  });
};

const getAllDataEmpaques = async () => {
  try {
    const response = await api.get(`convertidora/packagings`);
    if (response.status == 200 || response.status == 201) {
      productos.value = response.data.map((item) => {
        item.unit_type_id = item.type;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_add = ref(false);
let modelAdd = reactive({
  id_producto: null,
  tipo_producto: null,
  amount: 0,
  id_production_line: null,
});

let ProductionLines = ref([]);
const getAllProductionLines = async () => {
  try {
    const response = await api.get(`convertidora/productionLinesActives`);
    if (response.status == 200) {
      ProductionLines.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const DiscountProduct = async () => {
  try {
    modelAdd.tipo_producto = productSelect.value;
    modelAdd.amount = parseFloat(modelAdd.amount);
    const response = await api.post(`convertidora/discountInventory`, modelAdd);
    if (response.status == 200) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      if (productSelect.value === 1) {
        getAllDataEmpaques();
      } else {
        getAllDataMateria();
      }
      getAllHistory();
      closeModal();
      console.log(response.data);
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
};
const type = ref(null);
const product = ref("");
const selectedProduct = (item) => {
  type.value = item.type;
  product.value = `${item.code}-${item.name}`;
  modelAdd.id_producto = item.id_package;
  productSelect.value === 1 ? item.id_package : item.id_materia;
  modal_add.value = true;
};

const getAllHistory = async () => {
  try {
    const response = await api.get(`convertidora/historyWarehouse`);
    if (response.status == 200) {
      historyWarehouse.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

let historyCoil = ref([]);
/** get history extraction coil */
const getAllHistoryExtractionCoil = async () => {
  try {
    const response = await api.get(`convertidora/historyOutputCoil`);
    if (response.status == 200) {
      historyCoil.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const codigo = ref("");
const escaneando = async () => {
  try {
    const id = codigo.value.split("-")[0];
    let data = { coil_id: parseInt(id) };
    const response = await api.post(`convertidora/outputCoilMaterial`, data);
    if (response.status == 200 || response.status == 201) {
      getAllMateriaPrima();
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllHistoryExtractionCoil();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
};

const selectedItem = (item) => { };

const closeModal = () => {
  modelAdd.amount = 0;
  modelAdd.id_producto = null;
  modelAdd.id_production_line = null;
  modelAdd.tipo_producto = null;
  //productSelect.value = null;
  //product.value = "";
  modal_add.value = false;
};

const historySelect = ref(1);
const selectedTab = (valor) => {
  historySelect.value = valor;
};

// Función para formatear fechas
const formatDate = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}`;
};

const modal_confirm_return = ref(false);
const codeReturn = ref(null);
const idCoil = ref(null);
// Función para confirmar el retorno de una bobina
const confirmReturnCoil = (coil) => {
  console.log(coil);
  codeReturn.value = coil.code;
  idCoil.value = coil.id_coil;
  modal_confirm_return.value = true;
};

// Función para retornar una bobina al inventario
const returnCoil = async () => {
  try {
    // Si el usuario confirma, proceder con la API
    const response = await api.post("convertidora/returnCoilMaterial", {
      coil_id: idCoil.value,
    });

    if (response.status === 200 || response.status === 201) {
      // Actualizar la lista de historial
      await getAllHistoryExtractionCoil();
      // Actualizar el inventario de materia prima
      await getAllMateriaPrima();
      // Cerrar el modal de confirmación
      closeModalReturn();
      // Mostrar notificación de éxito
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
    }
  } catch (error) {
    console.error(error);
    // Mostrar notificación de error
    notification.setActiveNotification(
      "error",
      "mdi-alert-circle",
      error.response?.data?.message || "Error al retornar la bobina"
    );
  }
};

const closeModalReturn = () => {
  modal_confirm_return.value = false;
  codeReturn.value = null;
  idCoil.value = null;
};

// Nueva función para procesar el escaneo
const procesarEscaneo = async () => {
  if (!codigo.value.trim()) return;

  try {
    // Cerrar modal de scanner
    modal_scanner.value = false;

    // Procesar el código escaneado
    await escaneando();

    // Limpiar código
    codigo.value = "";
  } catch (error) {
    console.error('Error al procesar escaneo:', error);
    // Mantener el modal abierto si hay error
    modal_scanner.value = true;
  }
};

// Función para cerrar el scanner
const cerrarScanner = () => {
  modal_scanner.value = false;
  codigo.value = "";
};

// Función para abrir input manual
const abrirInputManual = () => {
  modal_scanner.value = false;
  modal_input_manual.value = true;
  codigoManual.value = "";
};

// Función para cerrar input manual
const cerrarInputManual = () => {
  modal_input_manual.value = false;
  codigoManual.value = "";
};

// Función para procesar código manual
const procesarCodigoManual = async () => {
  if (!codigoManual.value.trim()) return;

  try {
    // Asignar el código manual al código principal
    codigo.value = codigoManual.value;

    // Cerrar modal manual
    modal_input_manual.value = false;

    // Procesar el código
    await escaneando();

    // Limpiar códigos
    codigo.value = "";
    codigoManual.value = "";
  } catch (error) {
    console.error('Error al procesar código manual:', error);
    // Reabrir modal manual si hay error
    modal_input_manual.value = true;
  }
};

const modal_scanner = ref(false);
const modal_input_manual = ref(false);
const codigoManual = ref("");
const scannerInput = ref(null);
</script>

<style lang="scss">
// Variables
$card-border-radius: 12px;
$transition-speed: 0.3s;

// Tarjeta de selección de tipo de producto
.product-type-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  .product-type-item {
    background-color: #fff;
    padding: 16px;
    border-radius: 12px;
    text-align: center;
    color: $secondary;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    cursor: pointer;
    transition: all $transition-speed;
    position: relative;
    height: 100px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;

    .product-type-indicator {
      position: absolute;
      top: 0px;
      right: 0px;
      font-size: 24px;
      color: $secondary;
    }
  }

  .product-type-label {
    font-size: 18px;
    font-weight: 600;
  }

  .product-type-selected {
    background-color: $secondary;
    color: #fff;
  }
}

// Contenido de productos
.content-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  height: 68vh !important;
  overflow-y: scroll;

  &::-webkit-scrollbar {
    display: none;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }

  .scanner-section {
    display: flex;
    align-items: center;

    .scanner-btn {
      margin-right: 16px;
    }

    .scanner-input {
      flex: 1;
    }
  }

  .products-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 5px;

    .product-item {
      cursor: pointer;
      transition: transform $transition-speed;

      &:hover {
        transform: translateY(-4px);
      }
    }
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 200px;

    .q-icon {
      margin-bottom: 16px;
    }
  }
}

// Tarjeta de historial
.history-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  height: 90vh !important;

  .history-tabs {
    display: flex;
    gap: 16px;
    margin-bottom: 16px;

    .history-tab {
      padding: 8px 16px;
      border: 1px solid #ddd;
      border-radius: 8px;
      display: flex;
      align-items: center;
      cursor: pointer;
      transition: background-color $transition-speed;

      &:hover {
        background-color: #f9f9f9;
      }
    }

    .history-tab-active {
      background-color: $secondary;
      color: #fff;
      border-color: $secondary;
    }
  }

  .history-content {
    overflow-y: scroll;
    height: calc(100vh - 250px);

    &::-webkit-scrollbar {
      display: none;
    }

    .history-items {
      display: flex;
      flex-direction: column;
      gap: 5px;
      cursor: pointer;
    }
  }
}

// Estilos para history-item
.history-items {
  .history-item {
    background-color: white;
    border-radius: 10px;
    margin-bottom: 12px;
    transition: all $transition-speed;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    border-left: 4px solid #ef5555;

    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .history-item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 12px;
      background-color: rgba($secondary, 0.05);
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);

      .history-item-code {
        font-weight: 600;
        color: $secondary;
        font-size: 14px;
        display: flex;
        align-items: center;
      }

      .history-item-id {
        font-size: 12px;
        padding: 4px 8px;
      }
    }

    .history-item-body {
      padding: 10px 12px;

      .history-item-specs {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-bottom: 8px;

        .spec-item {
          display: flex;
          align-items: center;
          font-size: 13px;
          color: $grey-8;

          .q-icon {
            margin-right: 4px;
          }
        }
      }

      .history-item-container {
        font-size: 13px;
        color: $grey-8;
        display: flex;
        align-items: center;
        padding-top: 6px;
        border-top: 1px dashed rgba(0, 0, 0, 0.05);
      }
    }

    .history-item-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      background-color: rgba(0, 0, 0, 0.02);
      border-top: 1px solid rgba(0, 0, 0, 0.05);

      .history-item-date {
        font-size: 12px;
        color: $grey-7;
        display: flex;
        align-items: center;
      }

      .history-item-actions {
        display: flex;
        align-items: center;

        .history-item-status {
          font-size: 11px;
          height: 20px;
        }

        .return-btn {
          transition: transform $transition-speed;

          &:hover {
            transform: scale(1.1);
            color: $secondary;
          }
        }
      }
    }
  }
}

// Modo oscuro
body.body--dark {
  .history-items {
    .history-item {
      background-color: #2d2d2d;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);

      .history-item-header {
        background-color: rgba($secondary, 0.15);
        border-bottom-color: rgba(255, 255, 255, 0.05);
      }

      .history-item-body {
        .history-item-specs {
          .spec-item {
            color: #e0e0e0;
          }
        }

        .history-item-container {
          color: #e0e0e0;
          border-top-color: rgba(255, 255, 255, 0.05);
        }
      }

      .history-item-footer {
        background-color: rgba(0, 0, 0, 0.2);
        border-top-color: rgba(255, 255, 255, 0.05);

        .history-item-date {
          color: #bdbdbd;

        }
      }
    }
  }
}
</style>
