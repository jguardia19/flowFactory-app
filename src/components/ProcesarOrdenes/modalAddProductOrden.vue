<template>
  <q-dialog v-model="modal">
    <q-card style="width: 600px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">AGREGAR PRODUCTO A LA ORDEN</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black"
      >
        <div class="row">
          <div class="col-12">
            <div v-if="duplicateError" class="error-message q-mb-md">
              <q-banner class="bg-negative text-white">
                <template v-slot:avatar>
                  <q-icon name="mdi-alert" />
                </template>
                Este producto con este empaque ya existe en el pedido
              </q-banner>
            </div>

            <q-select
              class="q-mb-md q-mt-sm"
              outlined
              :options="products"
              option-value="id"
              option-label="fullName"
              emit-value
              map-options
              v-model="datos.product_id"
              @update:model-value="checkDuplicate"
              label="Selecciona Producto"
            >
              <template v-slot:label>
                <q-icon
                  name="mdi-package-variant"
                  color="secondary"
                  size="24px"
                />
                Seleccionar Producto
              </template>
            </q-select>
            <q-select
              class="q-mb-md q-mt-sm"
              outlined
              :options="brands"
              option-value="id"
              option-label="name"
              emit-value
              map-options
              v-model="datos.packaging_id"
              @update:model-value="checkDuplicate"
              label="Selecciona Empaque"
            >
              <template v-slot:label>
                <q-icon name="mdi-tag-outline" color="secondary" size="24px" />
                Seleccionar Empaque
              </template>
            </q-select>
            <q-input
              class="q-mb-md"
              type="number"
              outlined
              label="Cantidad"
              v-model="datos.quantity"
            >
              <template v-slot:label>
                <q-icon name="mdi-numeric" color="secondary" size="24px" />
                Cantidad
              </template>
            </q-input>
            <div class="q-gutter-sm q-mt-md" v-if="product.id">
              <p>Seleccione precio a aplicar:</p>
              <q-radio
                checked-icon="task_alt"
                unchecked-icon="panorama_fish_eye"
                v-model="datos.tipoPrecio"
                :val="product.precio_1"
                :label="`$${product.precio_1}`"
              />
              <q-radio
                checked-icon="task_alt"
                unchecked-icon="panorama_fish_eye"
                v-model="datos.tipoPrecio"
                :val="product.precio_2"
                :label="`$${product.precio_2}`"
              />
              <q-radio
                checked-icon="task_alt"
                unchecked-icon="panorama_fish_eye"
                v-model="datos.tipoPrecio"
                :val="product.precio_3"
                :label="`$${product.precio_3}`"
              />
              <q-radio
                checked-icon="task_alt"
                unchecked-icon="panorama_fish_eye"
                v-model="datos.tipoPrecio"
                val="otro"
                label="Otro"
              />
            </div>
            <q-input
              class="q-mb-md"
              type="number"
              outlined
              label="Precio"
              v-model="datos.price"
              :disable="datos.tipoPrecio !== 'otro'"
            >
              <template v-slot:label>
                <q-icon name="mdi-cash" color="secondary" size="24px" />
                Precio
              </template>
            </q-input>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn
          label="agregar"
          color="secondary"
          @click="emit('save')"
          :disable="duplicateError || !datos.product_id || !datos.packaging_id"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { onMounted, ref, toRefs, watch } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  brands: Array,
  products: Array,
  detallePedido: Array,
});

const { datos, modal, products, detallePedido } = toRefs(props);
const emit = defineEmits(["close", "save", "buscar"]);

const product = ref({});
const duplicateError = ref(false);

const buscar = (id) => {
  product.value = products.value.find((prod) => prod.id === id);
  emit("buscar", id);
};

const checkDuplicate = () => {
  duplicateError.value = false;

  if (
    datos.value.product_id &&
    datos.value.packaging_id &&
    detallePedido.value
  ) {
    // Verificar si ya existe un item con la misma combinación de producto y empaque
    const exists = detallePedido.value.some(
      (item) =>
        item.product_id === datos.value.product_id &&
        item.packaging_id === datos.value.packaging_id
    );

    if (exists) {
      duplicateError.value = true;
    }
  }
};

// Observar cambios en product_id y packaging_id para verificar duplicados
watch(
  () => datos.value.product_id,
  () => {
    buscar(datos.value.product_id);
    checkDuplicate();
  }
);

watch(() => datos.value.packaging_id, checkDuplicate);

// Reiniciar el producto cuando se cierra el modal
watch(
  () => modal.value,
  (newValue) => {
    if (!newValue) {
      // Si el modal se cierra, reiniciar el producto
      product.value = {};
      duplicateError.value = false;
    }
  }
);
</script>

<style>
.error-message {
  border-radius: 4px;
}
</style>
