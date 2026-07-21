<template>
  <q-page padding>
    <modal-crear-pedido :modal="modal_pedido" :cliente="client" :accion="action" :datos="modelOrder"
      :serviceTransporter="services" :addresClient="address" @close="closeModal" @select="selectedAddress"
      @save="addNewPedido"></modal-crear-pedido>

    <div class="row q-col-gutter-md">
      <!-- Encabezado con título y estadísticas -->
      <div class="col-12">
        <q-card class="bg-primary text-white">
          <q-card-section>
            <div class="row">
              <div class="text-h5 q-mb-md col-6">
                <q-icon name="mdi-clipboard-text-outline" size="28px" class="q-mr-sm" />
                Crear nuevo pedido
              </div>
              <div class="row q-col-gutter-sm col-6 flex justify-end">
                <div class="col-md-3 col-sm-6 col-xs-12">
                  <q-card class="bg-secondary text-white">
                    <q-card-section class="q-pa-sm">
                      <div class="text-subtitle2">Total productos</div>
                      <div class="text-h6">{{ totalP }}</div>
                    </q-card-section>
                  </q-card>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Formulario de selección -->
      <div class="col-12">
        <q-card>
          <q-card-section>
            <div class="row q-col-gutter-md">
              <div class="col-md-4 col-sm-6 col-xs-12">
                <q-select outlined :options="clients" option-value="client_id" :option-label="(item) =>
                  item ? item.client_name : 'Cliente no disponible'
                  " emit-value map-options v-model="modelOrder.client_id"
                  @update:model-value="selectClient(modelOrder.client_id)" label="Selecciona Cliente" class="selection">
                  <template v-slot:prepend>
                    <q-icon name="mdi-account" color="secondary" />
                  </template>
                  <template v-slot:no-option>
                    <q-item>
                      <q-item-section class="text-grey">
                        No hay clientes disponibles
                      </q-item-section>
                    </q-item>
                  </template>
                </q-select>
              </div>

              <div class="col-md-4 col-sm-6 col-xs-12">
                <q-select outlined :options="brands" option-value="id" :option-label="(item) => (item ? item.name : 'Empaque no disponible')
                  " emit-value map-options v-model="empaqueId" @update:model-value="selectEmpaque(empaqueId)"
                  label="Selecciona Empaque" class="selection" :disable="!modelOrder.client_id">
                  <template v-slot:prepend>
                    <q-icon name="mdi-package-variant" color="secondary" />
                  </template>
                  <template v-slot:no-option>
                    <q-item>
                      <q-item-section class="text-grey">
                        No hay empaques disponibles
                      </q-item-section>
                    </q-item>
                  </template>
                </q-select>
              </div>

              <div class="col-md-4 col-sm-6 col-xs-12" v-if="productsStore.productos.length > 0">
                <q-select outlined :options="productsStore.productos" option-value="id" :option-label="(item) =>
                  item
                    ? `${item.code}-${item.name}`
                    : 'Producto no disponible'
                  " emit-value map-options v-model="productId" @update:model-value="selectProduct(productId)"
                  label="Selecciona Producto" class="selection" :disable="!empaqueId">
                  <template v-slot:prepend>
                    <q-icon name="mdi-cube" color="secondary" />
                  </template>
                  <template v-slot:no-option>
                    <q-item>
                      <q-item-section class="text-grey">
                        No hay productos disponibles
                      </q-item-section>
                    </q-item>
                  </template>
                </q-select>
              </div>

              <div class="col-md-4 col-sm-6 col-xs-12">
                <q-checkbox v-model="modelOrder.isHorizon" label="Pedido para Horizon Polymers" color="secondary"
                  class="q-mt-md" />
              </div>

              <div class="col-12 text-right">
                <q-btn label="Agregar producto" color="secondary" icon-right="mdi-plus" @click="addProduct()"
                  :disable="!modelOrder.client_id || !empaqueId || !productId" class="q-px-md"></q-btn>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Tabla de productos seleccionados -->
      <div class="col-12" v-if="productosSeleccionados.length > 0">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-cart" class="q-mr-sm" />
              Productos seleccionados
            </div>
            <q-table :rows="productosSeleccionados" :columns="columns" row-key="product_id" flat bordered
              :pagination="{ rowsPerPage: 10 }">
              <template v-slot:body-cell-index="props">
                <q-td :props="props">
                  {{ props.rowIndex + 1 }}
                </q-td>
              </template>

              <template v-slot:body-cell-quantity="props">
                <q-td :props="props" class="flex justify-center">
                  <q-input outlined type="number" dense v-model="productosSeleccionados[props.rowIndex].quantity"
                    style="width: 100px"></q-input>
                </q-td>
              </template>

              <template v-slot:body-cell-actions="props">
                <q-td :props="props" class="text-center">
                  <q-btn round flat icon="mdi-trash-can" color="negative" @click="deleteProduct(props.rowIndex)"
                    size="sm">
                    <q-tooltip>Eliminar producto</q-tooltip>
                  </q-btn>
                </q-td>
              </template>

              <template v-slot:bottom>
                <div class="full-width row justify-between q-pa-sm">
                  <div class="text-subtitle1">
                    <q-icon name="mdi-information" color="primary" />
                    Total productos: <strong>{{ totalP }}</strong>
                  </div>
                  <q-btn label="Procesar pedido" color="secondary" icon-right="mdi-check-circle" @click="crearPedido()"
                    :disable="productosSeleccionados.some((p) => p.quantity <= 0)
                      "></q-btn>
                </div>
              </template>
            </q-table>
          </q-card-section>
        </q-card>
      </div>

      <!-- Mensaje cuando no hay productos -->
      <div class="col-12" v-else>
        <q-card class="text-center q-pa-lg">
          <q-icon name="mdi-cart-outline" size="100px" color="grey-5" />
          <div class="text-h6 q-mt-md text-grey-8">
            No hay productos seleccionados
          </div>
          <div class="text-subtitle1 text-grey-7 q-mb-md">
            Selecciona un cliente, empaque y producto para comenzar
          </div>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { api } from "src/boot/axios";
import { onMounted, reactive, ref, computed } from "vue";

//import components
import modalCrearPedido from "src/components/Pedidos/modalCrearPedido.vue";

//import store
import { useLoginStore } from "src/core/auth/login-store";
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
import { useProductsStore } from "src/stores/products-store";

const notification = useNotificationAppStore();
const login = useLoginStore();
const productsStore = useProductsStore();

// Definición de columnas para la tabla
const columns = [
  { name: "index", align: "center", label: "#", field: "index" },
  { name: "product", align: "left", label: "Producto", field: "fullName" },
  { name: "packaging", align: "left", label: "Empaque", field: "packaging" },
  { name: "quantity", align: "center", label: "Cantidad", field: "quantity" },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

onMounted(async () => {
  try {
    await Promise.all([
      getAllClients(login.rol),
      productsStore.getAllProducts(),
      getAllBrands(),
      getAllServices(),
    ]);

  } catch (e) {
    console.error("Error al cargar datos iniciales:", e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar los datos iniciales"
    );
  }
});

let clients = ref([]);
const getAllClients = async (rol) => {
  let URL =
    rol === "Admin" ? "clientsActives" : `clientsSeller/${login.id_user}`;
  try {
    const response = await api.get(`convertidora/${URL}`);
    if (response.status == 200 || response.status == 201) {
      if (login.rol === "Admin") {
        clients.value = response.data.map((item) => {
          item.client_id = item.id;
          item.client_name = item.nameClient;
          return item;
        });
      } else {
        clients.value = response.data;
      }
    }
  } catch (e) {
    console.log(e);
  }
};


let brands = ref([]);
const getAllBrands = async () => {
  try {
    const response = await api.get(`convertidora/brands`);
    if (response.status == 200) {
      brands.value = response.data.map((item) => {
        item.estado = item.status === 1 ? true : false;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const client = ref(null);
const selectClient = (item) => {
  let cliente = clients.value.find((clien) => clien.client_id === item);
  client.value = cliente.client_name;
  modelOrder.num_pedido = cliente.num_pedidos;
  getAllAddressClient(item);
};

let product = ref();
const selectProduct = (id) => {
  if (id && productsStore.productos.length > 0) {
    product.value = productsStore.productos.find((prod) => prod.id === id);
    if (!product.value) {
      console.warn(`Producto con ID ${id} no encontrado`);
    }
  }
};
let empaque = ref();
const selectEmpaque = (id) => {
  empaque.value = brands.value.find((bra) => bra.id === id);
};

const totalP = computed(() => {
  const acumular = (acumulador, pedido) =>
    acumulador + parseFloat(pedido.quantity);
  return productosSeleccionados.value.reduce(acumular, 0);
});

const addProduct = () => {
  if (!product.value || !empaque.value) {
    notification.setActiveNotification(
      "warning",
      "mdi-alert",
      "Selecciona un producto y empaque válidos"
    );
    return;
  }

  // Verificar si el producto ya existe
  const existeProducto = productosSeleccionados.value.some(
    (p) =>
      p.product_id === product.value.id && p.packaging_id === empaque.value.id
  );

  if (existeProducto) {
    notification.setActiveNotification(
      "warning",
      "mdi-alert",
      "Este producto con este empaque ya está agregado"
    );
    return;
  }

  const nuevoProducto = {
    product_id: product.value.id,
    packaging_id: empaque.value.id,
    fullName: `${product.value.code}-${product.value.name}`,
    packaging: empaque.value.name,
    quantity: 1,
  };

  productosSeleccionados.value.push(nuevoProducto);

  // Limpiar selecciones
  productId.value = null;
  //empaqueId.value = null;
  product.value = null;
  //empaque.value = null;
};

const deleteProduct = (index) => {
  productosSeleccionados.value.splice(index, 1);
};

let productosSeleccionados = ref([]);
const productId = ref(null);
const empaqueId = ref(null);
const modal_pedido = ref(false);
const action = ref("");
const modelOrder = reactive({
  num_pedido: null,
  client_id: null,
  total_products: 0,
  truck_id: 0,
  truck: null,
  service_id: null,
  address_id: null,
  priority: 0,
  seller_id: null,
  status_id: 1,
  productos: [],
  isHorizon: false,
});

const crearPedido = () => {
  const itemVacio = productosSeleccionados.value.some((p) => p.quantity <= 0);
  if (itemVacio) {
    notification.setActiveNotification(
      "warning",
      "mdi-alert",
      "Ninguna cantidad debe ir en 0, o menor a 0"
    );
  } else {
    action.value = "add";
    modal_pedido.value = true;
  }
};

let address = ref([]);
const getAllAddressClient = async (id) => {
  try {
    const response = await api.get(`convertidora/addressClient/${id}`);
    if (response.status == 200) {
      address.value = response.data.map((item) => {
        item.status = false;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

let services = ref([]);
const getAllServices = async () => {
  try {
    const response = await api.get(`convertidora/serviceTransportActives`);
    if (response.status == 200 || response.status == 201) {
      services.value = response.data;
    }
  } catch (e) {
    console.log();
  }
};

const selectedAddress = (id, index) => {
  modelOrder.address_id = id;
  address.value.forEach((i) => {
    i.status = false;
  });

  address.value[index].status = true;
};

const addNewPedido = async () => {
  try {
    const camposRequeridos = {
      service_id: "Servicio",
      address_id: "Dirección",
      truck: "Camión",
    };
    //convertir a int la cantidad de cada producto
    productosSeleccionados.value.forEach((p) => {
      p.quantity = parseInt(p.quantity);
    });


    // Obtener los campos que están vacíos (null o undefined)
    const camposNulos = Object.keys(camposRequeridos).filter(
      (campo) => modelOrder[campo] == null
    );

    if (camposNulos.length > 0) {
      //existen campos en null
      const nombresFaltantes = camposNulos.map(
        (campo) => camposRequeridos[campo]
      );
      const mensaje = `Debes completar los siguientes campos: ${nombresFaltantes.join(
        ", "
      )}`;
      notification.setActiveNotification("warning", "mdi-alert", mensaje);
    } else {
      //ejecutamos peticion
      modelOrder.seller_id = login.id_user;
      modelOrder.total_products = parseInt(totalP.value);
      modelOrder.productos = [...productosSeleccionados.value];
      modelOrder.isHorizon = modelOrder.isHorizon ? 1 : 0;

      const response = await api.post(`convertidora/orders`, modelOrder);
      if (response.status == 200 || response.status == 201) {
        notification.setActiveNotification(
          "success",
          "mdi-check-circle",
          response.data.message
        );
        productosSeleccionados.value = [];
        closeModal();
      }
    }
  } catch (e) {
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
    console.log(e);
  } finally {
    console.log("finish");
  }
};

const closeModal = () => {
  modelOrder.num_pedido = null;
  modelOrder.client_id = null;
  modelOrder.total_products = 0;
  modelOrder.truck_id = 0;
  modelOrder.truck = null;
  modelOrder.service_id = null;
  modelOrder.address_id = null;
  modelOrder.priority = 0;
  empaqueId.value = null;
  modelOrder.isHorizon = false;
  modal_pedido.value = false;
};
</script>

<style lang="scss">
.selection {
  background-color: #fff;
}

// Estilos para el modo oscuro
body.body--dark {
  .selection {
    background-color: #1d1d1d;
  }

  .q-table {
    background-color: #1d1d1d;

    th {
      background-color: #2d2d2d;
    }
  }
}
</style>
