<template>
  <q-dialog v-model="modal">
    <q-card style="width: 600px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white flex justify-between">
        <div class="text-h5">ENVIAR DINERO</div>
        <q-btn flat round icon="mdi-close" @click="closeModal()"></q-btn>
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
                v-model="datos.transaction" label="Efectivo" />
              <q-radio checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Electronica"
                v-model="datos.transaction" label="Electronica" />
            </div>

            <q-select v-if="datos.transaction === 'Electronica'" class="q-mb-md q-mt-sm" outlined :options="cuentas"
              emit-value map-options label="Selecciona Cuenta" v-model="datos.bank">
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

            <q-input outlined class="q-mb-md q-mt-sm" label="Referencia" type="date" v-model="datos.operation_at">
              <template v-slot:label>
                <q-icon name="mdi-calendar" color="secondary" size="24px" />
                Fecha operación
              </template>
            </q-input>
          </div>
        </div>
      </q-card-section>

      <q-separator />
      <q-card-section>
        <div class="row">
          <div class="col-12 text-right">
            <q-btn label="Guardar" color="secondary" @click="emit('save', numero)"></q-btn>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
});

const { datos, modal } = toRefs(props);
const emit = defineEmits(["close"]);

const cuentas = ref(["HSBC", "BBVA", "BANORTE", "CITYBANAMEX"]);

const closeModal = () => {
  emit("close");
};
</script>

<style lang="scss"></style>
