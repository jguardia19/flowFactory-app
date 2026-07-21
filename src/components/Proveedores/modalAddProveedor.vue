<template>
  <q-dialog v-model="modal">
    <q-card style="width: 700px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white flex justify-between">
        <div class="text-h6">{{ title }}</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row q-col-gutter-md">
          <div class="col-12 col-md-6">
            <q-input class="q-mb-md" outlined v-model="formData.name_provider" label="" :error="!!errors.name_provider"
              :error-message="errors.name_provider" @blur="validateField('name_provider')">
              <template v-slot:label>
                <q-icon name="mdi-account" color="secondary" size="24px" />
                Nombre de Proveedor: <span class="text-negative">*</span>
              </template>
            </q-input>

            <q-input class="q-mb-md" outlined v-model="formData.email" label="">
              <template v-slot:label>
                <q-icon name="mdi-email" color="secondary" size="24px" />
                Correo:
              </template>
            </q-input>

            <q-input class="q-mb-md" outlined v-model="formData.phone" label="">
              <template v-slot:label>
                <q-icon name="mdi-phone" color="secondary" size="24px" />
                Teléfono:
              </template>
            </q-input>

            <q-input class="q-mb-md" outlined v-model="formData.rfc" label="">
              <template v-slot:label>
                <q-icon name="mdi-card-account-details" color="secondary" size="24px" />
                RFC:
              </template>
            </q-input>
          </div>

          <div class="col-12 col-md-6">
            <q-select class="q-mb-md" outlined v-model="formData.state" :options="estados" label=""
              :error="!!errors.state" :error-message="errors.state" @blur="validateField('state')">
              <template v-slot:label>
                <q-icon name="mdi-map" color="secondary" size="24px" />
                Estado: <span class="text-negative">*</span>
              </template>
            </q-select>

            <q-input class="q-mb-md" outlined v-model="formData.city" label="">
              <template v-slot:label>
                <q-icon name="mdi-city" color="secondary" size="24px" />
                Ciudad:
              </template>
            </q-input>

            <q-input class="q-mb-md" outlined v-model="formData.colonia" label="">
              <template v-slot:label>
                <q-icon name="mdi-home-city" color="secondary" size="24px" />
                Colonia:
              </template>
            </q-input>

            <q-input class="q-mb-md" outlined v-model="formData.postal_code" label="">
              <template v-slot:label>
                <q-icon name="mdi-mailbox" color="secondary" size="24px" />
                Código Postal:
              </template>
            </q-input>
          </div>

          <div class="col-12">
            <q-input class="q-mb-md" outlined type="textarea" v-model="formData.direction" rows="3" label="">
              <template v-slot:label>
                <q-icon name="mdi-map-marker" color="secondary" size="24px" />
                Dirección Completa:
              </template>
            </q-input>
          </div>

          <div class="col-12 col-md-6">
            <q-input class="q-mb-md" outlined v-model="formData.name_service" label="" :error="!!errors.name_service"
              :error-message="errors.name_service" @blur="validateField('name_service')">
              <template v-slot:label>
                <q-icon name="mdi-truck-delivery" color="secondary" size="24px" />
                Servicio que ofrece: <span class="text-negative">*</span>
              </template>
            </q-input>
          </div>

          <div class="col-12 col-md-6">
            <q-select class="q-mb-md" outlined v-model="formData.type_discharge_id" :options="tiposDescarga"
              option-value="id" option-label="name" emit-value map-options label="" :error="!!errors.type_discharge_id"
              :error-message="errors.type_discharge_id" @blur="validateField('type_discharge_id')">
              <template v-slot:label>
                <q-icon name="mdi-format-list-bulleted-type" color="secondary" size="24px" />
                Tipo de Servicio: <span class="text-negative">*</span>
              </template>
            </q-select>
          </div>

          <div class="col-12">
            <q-toggle v-model="formData.status" :true-value="1" :false-value="0" label="Proveedor Activo"
              color="secondary" />
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="CREAR" color="secondary" @click="submitForm" v-if="action === 'add'" :loading="isSubmitting" />
        <q-btn label="EDITAR" color="warning" @click="submitForm" v-else :loading="isSubmitting" :disable="!isValid" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, onMounted, watch } from "vue";
import { api } from "src/boot/axios";
import { useForm, rules } from "src/composables/useForm";

const props = defineProps({
  modal: Boolean,
  title: String,
  action: String,
  datos: Object,
});

const { modal, title, action, datos } = toRefs(props);
const emit = defineEmits(["close", "save", "edit"]);

// Definir reglas de validación
const validationRules = {
  name_provider: [rules.required("El nombre del proveedor es obligatorio")],
  state: [rules.required("El estado es obligatorio")],
  name_service: [rules.required("El servicio que ofrece es obligatorio")],
  type_discharge_id: [rules.required("El tipo de servicio es obligatorio")],
};

// Inicializar el formulario con useForm
const {
  formData,
  errors,
  isSubmitting,
  isValid,
  validateField,
  validateForm,
  handleSubmit,
  resetForm,
} = useForm({}, validationRules);

// Lista de estados de México
const estados = ref([
  "Aguascalientes",
  "Baja California",
  "Baja California Sur",
  "Campeche",
  "Chiapas",
  "Chihuahua",
  "Ciudad de México",
  "Coahuila",
  "Colima",
  "Durango",
  "Estado de México",
  "Guanajuato",
  "Guerrero",
  "Hidalgo",
  "Jalisco",
  "Michoacán",
  "Morelos",
  "Nayarit",
  "Nuevo León",
  "Oaxaca",
  "Puebla",
  "Querétaro",
  "Quintana Roo",
  "San Luis Potosí",
  "Sinaloa",
  "Sonora",
  "Tabasco",
  "Tamaulipas",
  "Tlaxcala",
  "Veracruz",
  "Yucatán",
  "Zacatecas",
]);

// Sincronizar datos del prop con formData
watch(
  datos,
  (newValue) => {
    if (newValue) {
      Object.keys(newValue).forEach((key) => {
        formData[key] = newValue[key];
      });
    }
  },
  { immediate: true, deep: true }
);

// Sincronizar cambios de formData con el objeto datos
watch(
  formData,
  (newValue) => {
    if (newValue) {
      Object.keys(newValue).forEach((key) => {
        if (datos.value) {
          datos.value[key] = newValue[key];
        }
      });
    }
  },
  { deep: true }
);

const tiposDescarga = ref([]);

// Manejar el envío del formulario
const submitForm = async () => {
  await handleSubmit(() => {
    if (action.value === "add") {
      emit("save");
    } else {
      emit("edit");
    }
    return Promise.resolve();
  });
};

onMounted(async () => {
  try {
    const response = await api.get("convertidora/typeDischargeActives");
    if (response.status === 200) {
      tiposDescarga.value = response.data;
      // Eliminar el último elemento del array
      tiposDescarga.value.pop();
    }
  } catch (error) {
    console.error("Error al cargar tipos de descarga:", error);
  }
});
</script>

<style lang="scss">
.q-field__label {
  font-size: 14px;
}

.text-negative {
  color: #c10015;
}
</style>
