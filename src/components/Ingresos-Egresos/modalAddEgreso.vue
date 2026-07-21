<template>
  <q-dialog v-model="modal">
    <q-card style="width: 600px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white flex justify-between">
        <div class="text-h6">{{ title }}</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12">
            <q-select class="q-mb-md q-mt-sm" outlined :options="clients" option-value="id" option-label="nameClient"
              emit-value map-options label="Selecciona Cliente" v-model="datos.client_id"
              v-if="mode === 2 || mode === 6">
              <template v-slot:label>
                <q-icon name="mdi-bank" color="secondary" size="24px" />
                Seleccionar Cliente
              </template>
            </q-select>

            <div class="q-gutter-sm">
              <p style="font-size: 18px" class="text-secondary">
                Selecciona tipo de Pago
              </p>
              <q-radio checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Efectivo"
                v-model="datos.type_payment" label="Efectivo" />
              <q-radio checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Electronica"
                v-model="datos.type_payment" label="Electronica" />
            </div>

            <q-select v-if="datos.type_payment === 'Electronica'" class="q-mb-md q-mt-sm" outlined :options="cuentas"
              option-value="id" option-label="name" emit-value map-options label="Selecciona Cuenta"
              v-model="datos.account_id">
              <template v-slot:label>
                <q-icon name="mdi-bank" color="secondary" size="24px" />
                Seleccionar Cuenta
              </template>
            </q-select>

            <q-input outlined class="q-mb-md q-mt-sm" label="Monto" type="number" prefix="$" v-model="datos.amount">
              <template v-slot:label>
                <q-icon name="mdi-cash" color="secondary" size="24px" />
                Monto:
              </template>
            </q-input>
            <q-input outlined class="q-mb-md q-mt-sm" label="Referencia" type="text" v-model="datos.reference">
              <template v-slot:label>
                <q-icon name="mdi-pencil" color="secondary" size="24px" />
                Referencia:
              </template>
            </q-input>
            <q-input outlined class="q-mb-md q-mt-sm" label="Fecha Operación" type="date" v-model="datos.operation_at">
              <template v-slot:label>
                <q-icon name="mdi-calendar" color="secondary" size="24px" />
                Fecha Operación:
              </template>
            </q-input>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="Guardar" color="secondary" @click="emit('save')" :loading="loading" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, onMounted } from "vue";
import { api } from "src/boot/axios";

const props = defineProps({
  modal: Boolean,
  accion: String,
  datos: Object,
  cuentas: Array,
  title: String,
  mode: Number,
  loading: Boolean,
});

const { datos, modal, action, cuentas, title } = toRefs(props);
const emit = defineEmits(["close", "save", "updated", "select"]);

onMounted(() => {
  getAllClients();
});

let clients = ref([]);
const getAllClients = async () => {
  try {
    const response = await api.get(`convertidora/clients`);
    if (response.status == 200 || response.status == 201) {
      clients.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};
</script>

<style lang="scss"></style>
