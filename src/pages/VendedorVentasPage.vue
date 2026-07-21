<template>
  <q-page padding>
    <modal-detail-pedido :modal="modal_detail" :pedido="pedido" :details="detalle_pedido" :address="address"
      :services="services" :trucks="trucks" :brands="brands" @close="closeModal"></modal-detail-pedido>

    <div class="row">
      <div class="col-12">
        <q-table title="" :rows="pedidos" :columns="columns" row-key="name" :filter="buscar"
          :rows-per-page-options="[20, 40]" :row-class="getRowClass">
          <template v-slot:top>
            <div class="col-4 q-table__title">
              Pedidos Creados
              <q-icon name="mdi-tag" color="secondary" size="32px" />
            </div>

            <q-space />
          </template>
          <template v-slot:body-cell-dir="props">
            <q-td :props="props">
              <div>
                <q-icon name="mdi-map-marker-account" size="15px"></q-icon>
                {{ props.row.state }} - {{ props.row.city }} /{{
                  props.row.address
                }}
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-cant="props">
            <q-td :props="props">
              <div>
                <q-chip color="purple" text-color="white" icon="mdi-tag">
                  {{ props.row.total_products }}
                </q-chip>
              </div>
            </q-td>
          </template>
          <template v-slot:body-cell-status="props">
            <q-td :props="props" :class="getEditingClass(props.row.editing)">
              <q-chip v-if="props.row.editing === 1" color="negative" text-color="white" icon="mdi-pencil">
                En edición
              </q-chip>
              <div v-else>
                <q-chip outline :color="getStatusColor(props.row.id_status)" text-color="white"
                  :icon="getStatusIcon(props.row.id_status)">
                  {{ props.row.order_status }}
                </q-chip>
              </div>
            </q-td>
          </template>
          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <div>
                <q-btn flat round color="secondary" icon="mdi-eye" @click="getDetailPedido(props.row)">
                  <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                    Ver Pedido
                  </q-tooltip>
                </q-btn>
                <q-btn flat round color="warning" icon="mdi-pencil" @click="editandoPedido(props.row)">
                  <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                    Editar Producto
                  </q-tooltip>
                </q-btn>
              </div>
            </q-td>
          </template>
        </q-table>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { computed, onMounted, reactive, ref } from "vue";
import { api } from "src/boot/axios";

//import stores
import { useLoginStore } from "src/core/auth/login-store";
const user = useLoginStore();

import { useOrdersSellerStore } from "src/stores/orders-seller-store";
const ordersSeller = useOrdersSellerStore();
const { pedidos } = storeToRefs(ordersSeller);

import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

import { useProductsStore } from "src/stores/products-store";
const productsStore = useProductsStore();
//import components
import modalDetailPedido from "src/components/Pedidos/modalDetailPedido.vue";

const buscar = ref("");
const columns = [
  {
    name: "num_order",
    align: "center",
    label: "Orden",
    field: "num_order",
    sortable: true,
  },
  {
    name: "nameClient",
    align: "center",
    label: "Cliente",
    field: "nameClient",
    sortable: true,
  },
  {
    name: "transport",
    align: "center",
    label: "Transporte",
    field: "transport",
    sortable: true,
  },
  {
    name: "dir",
    align: "center",
    label: "Dirección:",
    field: "dir",
    sortable: true,
  },
  {
    name: "cant",
    align: "center",
    label: "Cantidad",
    field: "cant",
    sortable: true,
  },
  {
    name: "status",
    align: "center",
    label: "Estatus",
    field: "status",
    sortable: true,
  },
  // {
  //   name: "vend",
  //   align: "center",
  //   label: "Vendedora",
  //   field: "vend",
  //   sortable: true,
  // },
  {
    name: "created_at",
    align: "center",
    label: "Creado",
    field: "created_at",
    sortable: true,
  },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

onMounted(async () => {
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  await ordersSeller.connect();
  await ordersSeller.getAllOrders(user.id_user);
  await getAllBrands();
  await productsStore.getAllProducts();
  await getAllServices();
});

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

let address = ref([]);
const getAllAddressClient = async (id) => {
  console.log(id);
  try {
    const response = await api.get(`convertidora/addressClient/${id}`);
    if (response.status == 200) {
      address.value = response.data.map((item) => {
        item.status = false;
        item.full_address = `${item.state} - ${item.city} - ${item.address}`;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_detail = ref(false);
let pedido = reactive({});
let detalle_pedido = ref([]);
let id_pedido = ref(null);

const getDetailPedido = async (item) => {
  try {
    pedido = Object.assign({}, item);
    let id = item.id;
    const response = await api.get(`convertidora/orders/detailDispatch/${id}`);
    if (response.status == 200 || response.status == 201) {
      detalle_pedido.value = response.data.map((i, index) => {
        i.indice = index;
        i.fullname = `${i.code}-${i.product_name}`;
        return i;
      });
      modal_detail.value = true;
    }
  } catch (e) {
    console.log(e);
  }
};

const editandoPedido = async (item) => {
  try {
    let data = {
      orden: item.id,
      edit: 1,
    };
    id_pedido.value = item.id;
    console.log(item);
    await getAllAddressClient(item.client_id);
    const response = await api.post(`convertidora/actualizar`, data);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
    }
    await getDetailPedido(item);
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
};

const closeModal = () => {
  pedido = {};
  modal_detail.value = false;
};

// Función para obtener el color según el estado
const getStatusColor = (statusId) => {
  switch (statusId) {
    case 1:
      return "light-blue-9";
    case 2:
      return "amber-9";
    case 3:
      return "purple-9";
    case 4:
      return "red-8";
    case 5:
      return "light-green-9";
    case 6:
      return "light-gray";
    default:
      return "grey";
  }
};

// Función para obtener el icono según el estado
const getStatusIcon = (statusId) => {
  switch (statusId) {
    case 1:
      return "mdi-clipboard-list";
    case 2:
      return "mdi-warehouse";
    case 3:
      return "mdi-truck-fast-outline";
    case 4:
      return "mdi-package-variant-closed-check";
    case 5:
      return "mdi-cash-check";
    case 6:
      return "mdi-pause-circle";
    default:
      return "mdi-help-circle";
  }
};

// Función para aplicar clase a toda la fila
const getRowClass = (row) => {
  return row.editing === 1 ? 'bg-red-1' : '';
};

// Función para obtener la clase CSS según editing
const getEditingClass = (editing) => {
  return editing === 1 ? 'editing-cell' : '';
};
</script>

<style scoped>
.editing-cell {
  background-color: #ffcdd2 !important;
  border-left: 4px solid #f44336;
}
</style>
