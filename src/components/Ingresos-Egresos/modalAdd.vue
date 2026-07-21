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
            <div class="q-gutter-sm">
              <p style="font-size: 18px" class="text-secondary">
                Selecciona tipo de Pago
              </p>

              <q-radio checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Efectivo"
                v-model="datos.type_payment" label="Efectivo" />
              <q-radio checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Electronico"
                v-model="datos.type_payment" label="Electronico" />
            </div>
            <q-select class="q-mb-md q-mt-sm" outlined :options="clientes" option-value="id" option-label="nameClient"
              emit-value map-options v-model="datos.client_id" label="Selecciona Cliente"
              v-if="mode === 1 || mode === 4">
              <template v-slot:label>
                <q-icon name="mdi-account" color="secondary" size="24px" />
                Seleccionar Cliente
              </template>
            </q-select>

            <q-select v-if="datos.type_payment === 'Electronico'" class="q-mb-md q-mt-sm" outlined :options="cuentas"
              option-value="id" option-label="name" emit-value map-options label="Selecciona Cuenta"
              v-model="datos.account_id">
              <template v-slot:label>
                <q-icon name="mdi-bank" color="secondary" size="24px" />
                Seleccionar Cuenta de Banco
              </template>
            </q-select>

            <q-input outlined class="q-mb-md q-mt-sm" label="Monto" type="number" prefix="$" v-model="datos.amount">
              <template v-slot:label>
                <q-icon name="mdi-cash" color="secondary" size="24px" />
                Monto:
              </template>
            </q-input>

            <q-input outlined class="q-mb-md q-mt-sm" label="Monto" type="number" prefix="Kg" v-model="datos.weight"
              v-if="mode === 2">
              <template v-slot:label>
                <q-icon name="mdi-weight-kilogram" color="secondary" size="24px" />
                Peso(kg):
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
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  accion: String,
  clientes: Array,
  datos: Object,
  cuentas: Array,
  title: String,
  mode: Number,
  loading: Boolean,
});

const { datos, modal, clientes, action, cuentas, title } = toRefs(props);
const emit = defineEmits(["close", "save", "updated", "select"]);
</script>

<style lang="scss"></style>
