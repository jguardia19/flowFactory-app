<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">CARRITO</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12">
            <div class="cart">
              <q-avatar color="primary">
                <q-icon name="mdi-dolly" color="white"></q-icon>
              </q-avatar>
              <p class="codigo">{{ datos.codigo }}</p>
            </div>
            <p class="text-weight-bold">Estatus del Carrito: <q-chip class="q-ml-sm" outline
                :color="datos.status ? 'positive' : 'negative'">
                {{ datos.status ? 'Activo' : 'Inactivo' }}
              </q-chip> </p>
            <label for="status" v-if="accion === 'add'">Cambiar Estatus:</label>
            <q-toggle v-model="datos.status" checked-icon="check" color="positive"
              :label="estatus ? 'Activo' : 'Inactivo'" unchecked-icon="clear" @click="changeStatus()"
              v-if="accion === 'add'" />

          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" class="q-mr-md" />
        <a :href="`${API_URL}convertidora/reports/barcodeCart/${id}`" target="_blank" v-if="accion === 'view'">
          <q-btn label="Imprimir Codigo de Barra" color="warning" icon="mdi-barcode"></q-btn>
        </a>
        <q-btn label="CREAR" color="secondary" @click="crear()" v-else />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, onMounted } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  accion: String,
  data: Object,
  id: Number,
});

onMounted(() => {
  API_URL.value = process.env.API_URL;
});

const API_URL = ref("");
const { datos, modal, accion, id } = toRefs(props);
const emit = defineEmits(["close", "save"]);

const crear = () => {
  emit("save", status.value);
};
</script>

<style lang="scss" scoped>
.cart {
  width: 100%;
  height: 60px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  padding: 5px;
  border-radius: 5px;
  background-color: $secondary;
  box-shadow: 0px 0px 5px 3px #d3d3d3;

  .codigo {
    font-size: 18px;
    color: #fff;
    margin-left: 10px;
    margin-top: 10px;
  }
}
</style>
