<template>
  <q-page padding>
    <modal-module
      :modal="modal_module"
      :datos="modelModulo"
      :title="titleModal"
      :action="accion"
      @close="closeModal"
      @selected="openModalIcons"
      @save="createModule"
    ></modal-module>

    <modal-icons
      :modal="modal_icons"
      :icons="iconos"
      @selected="seleccionarIcono"
      @close="closeModalIcon"
    ></modal-icons>

    <div class="row">
      <div class="col-6">Modulos</div>
      <div class="col-6" align="right">
        <q-btn
          color="primary"
          label="CREAR MODULO"
          @click="addModule()"
        ></q-btn>
      </div>
      <div class="col-12">
        <div class="contenedor-modules q-mt-md">
          <div class="item-module" v-for="item of modulos" :key="item.id">
            <div class="container-icon">
              <div class="icon">
                <q-icon
                  :name="item.icon"
                  size="40px"
                  color="secondary"
                ></q-icon>
              </div>
            </div>
            <div class="container-text">
              <p class="name-module">{{ item.name }}</p>
              <span class="rute">{{ item.rute }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { api } from "src/boot/axios";
import axios from "axios";
import { computed, onMounted, reactive, ref } from "vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import components
import modalModule from "src/components/modules/modalModule.vue";
import modalIcons from "src/components/modules/modalIcons.vue";

onMounted(() => {
  getAllModules();
  getAllIcons();
});

let modulos = ref([]);
const getAllModules = async () => {
  try {
    const response = await api.get(`modules`);
    if (response.status == 200 || response.status == 201) {
      modulos.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

let iconos = ref([]);
const modal_icons = ref(false);
const getAllIcons = async () => {
  try {
    const response = await api.get(`icons`);
    if (response.status == 200) {
      iconos.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const seleccionarIcono = (icon) => {
  modelModulo.icon = icon;
  closeModalIcons();
};

const closeModalIcons = () => {
  modal_icons.value = false;
};

const openModalIcons = () => {
  modelModulo.icon = "";
  modal_icons.value = true;
};

const modal_module = ref(false);
const accion = ref("");
const titleModal = computed(() => {
  return accion.value === "add" ? "Crear modulo" : "Editar modulo";
});
let modelModulo = reactive({
  name: "",
  rute: "",
  icon: "",
  description: "",
  status: 1,
});

const addModule = () => {
  accion.value = "add";
  modal_module.value = true;
};

const createModule = async () => {
  try {
    modelModulo.rute = `/${modelModulo.rute}`;
    const response = await api.post(`module`, modelModulo);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllModules();
      closeModal();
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

const editedItem = (item) => {
  modelModulo.name = item.name;
  modelModulo.rute = item.rute;
  modelModulo.icon = item.icon;
  modelModulo.status = item.status;
  //modal_module.value  = true
};

const closeModal = () => {
  modelModulo.name = "";
  modelModulo.rute = "";
  modelModulo.icon = "";
  modelModulo.status = "";
  modelModulo.description = "";
  accion.value = "";
  modal_module.value = false;
};

const closeModalIcon = () => {
  modal_icons.value = false;
};
</script>

<style lang="scss">
.contenedor-modules {
  width: 100%;
  height: auto;
  display: flex;
  justify-content: flex-start;
  gap: 20px;
  flex-wrap: wrap;
  padding: 10px;

  .item-module {
    width: 240px;
    height: 80px;
    background-color: $secondary;
    border-radius: 10px;
    display: flex;
    align-items: center;
    color: #fff;
    cursor: pointer;
    transition: all 0.5s;

    &:hover {
      transform: translateY(-15px);
    }

    .container-icon {
      width: 30%;
      text-align: center;
      display: flex;
      justify-content: center;

      .icon {
        width: 80%;
        height: 60px;
        background-color: $yellow;
        border-radius: 10px;
        display: grid;
        place-items: center;
      }
    }

    .container-text {
      width: 68%;
      height: 95%;
      padding: 5px;

      .name-module {
        font-weight: bold;
        font-size: 12px;
        text-transform: uppercase;
      }

      .rute {
        font-style: italic;
      }
    }
  }
}
</style>
