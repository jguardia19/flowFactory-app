<template>
  <q-page padding>
    <modal-create-brand :modal="modal_brand" :datos="modelBrand" :title="titleModal" :action="accion"
      @close="closeModal" @save="saveBrand" @updated="updatedBrand"></modal-create-brand>
    <div class="row">
      <div class="col-12">
        <q-table title="" :rows="brands" :columns="columns" row-key="name" :rows-per-page-options="[20, 40]">
          <template v-slot:top>
            <div class="col-4 q-table__title">
              Marcas o Empaques
              <q-icon name="mdi-tag-plus-outline" color="primary" size="32px" />
            </div>
            <q-space />
            <q-btn color="primary" icon-right="add_circle_outline" label="Crear Marca o Empaque"
              @click="createBrand()" />
          </template>

          <template v-slot:body-cell-act="props">
            <q-td :props="props">
              <div>
                <q-chip outline :color="props.row.estado ? 'green-7' : 'negative'" text-color="white"
                  :icon="props.row.estado ? 'mdi-check-circle' : 'warning'">
                  <span v-if="props.row.estado">Activo</span>
                  <span v-else>Inactivo</span>
                </q-chip>
                <q-toggle checked-icon="check" v-model="props.row.estado" color="green" clickeable
                  @click="updateEstatusUser(props.row)" unchecked-icon="clear" />
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <div>
                <q-btn flat round color="secondary" icon="mdi-eye">
                  <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                    Ver Proveedor
                  </q-tooltip>
                </q-btn>
                <q-btn flat round color="warning" icon="mdi-pencil" @click="editedItem(props.row)">
                  <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                    Editar Proveedor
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
import { onMounted, reactive, ref, computed } from "vue";
import { api } from "src/boot/axios";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore()

//import components
import modalCreateBrand from "src/components/Brands/modalCreateBrand.vue";

let brands = ref([]);
const columns = [
  {
    name: "logo",
    align: "Logo",
    label: "Logo",
    field: "logo",
    sortable: true,
  },
  {
    name: "name",
    align: "center",
    label: "Nombre",
    field: "name",
    sortable: true,
  },
  {
    name: "description",
    align: "center",
    label: "Descripción",
    field: "description",
    sortable: true,
  },
  {
    name: "act",
    align: "center",
    label: "Estatus",
    field: "act",
    sortable: true,
  },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

onMounted(() => {
  getAllBrands();
});

const getAllBrands = async () => {
  try {
    const response = await api.get(
      `convertidora/brands`
    );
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

const modal_brand = ref(false);
let modelBrand = reactive({
  name: "",
  description: "",
  status: 1,
  logo: "",
});
const accion = ref("");
const titleModal = computed(() => {
  return accion.value === "add" ? "Crear Marca o  Empaque" : "Editar Marca o Empaque";
});

const createBrand = () => {
  accion.value = "add";
  modal_brand.value = true;
};

const saveBrand = async () => {
  try {
    const response = await api.post(
      `convertidora/brands`,
      modelBrand
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification("success", "mdi-check-circle", response.data.message)
      getAllBrands();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification("error", "mdi-alert", e.response.data.message)
  }
};

const idEdit = ref(null);
const editedItem = (item) => {
  idEdit.value = item.id;
  modelBrand = Object.assign({}, item);
  accion.value = "edit";
  modal_brand.value = true;
};

const updatedBrand = async () => {
  try {
    const response = await api.put(
      `convertidora/brands/${idEdit.value}`,
      modelBrand
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification("success", "mdi-check-circle", response.data.message)
      getAllBrands();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification("error", "mdi-alert", e.response.data.message)
  }
};

const updateEstatusUser = (item) => console.log(item);

const closeModal = () => {
  modelBrand.name = "";
  modelBrand.description = "";
  modal_brand.value = false;
};
</script>

<style></style>
