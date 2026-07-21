<template>
  <q-dialog v-model="modal">
    <q-card style="width: 600px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">CARGAR PRODUCTO</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12">
            <div class="cart">
              <div class="icon">
                <q-icon name="mdi-dolly" color="white" size="30px"></q-icon>
              </div>

              <p>Codigo: {{ carrito }}</p>
            </div>
            <div class="mensaje info" v-if="prueba === 0">
              <q-icon name="mdi-information" color="info" size="24px"></q-icon>
              <p>
                Introduce Producto, empaque y cantidad para agregar productos a
                inventario.
              </p>
            </div>
            <div class="mensaje warning" v-if="prueba === 1">
              <q-icon name="mdi-alert" color="warning" size="24px"></q-icon>
              <p>
                Haz realizado un intento fállido, donde lo que ingresaste no
                coincide con lo registrado en la linea de Producción, tendrás un
                segundo intento para registrar.
              </p>
            </div>
            <div class="mensaje error" v-if="prueba === 2">
              <q-icon name="mdi-alert-circle" color="negative" size="24px"></q-icon>
              <p>
                Haz intentado dos veces de manera erronea los datos del
                producto, en este intento se guardara la información que
                suministre y se levantara un reporte.
              </p>
            </div>
            <q-select class="q-mt-md" outlined :options="productos" option-value="id"
              :option-label="(item) => `${item.code}-${item.name}`" emit-value map-options v-model="datos.product_id"
              @update:model-value="emit('buscar', datos.product_id)" label="Selecciona Producto">
              <template v-slot:label>
                <q-icon name="mdi-tag" color="secondary" size="24px" />
                Selecciona Producto
              </template>
            </q-select>
            <q-select class="q-mt-md" outlined :options="empaques" option-value="id" option-label="name" emit-value
              map-options v-model="datos.packaging_id" label="Selecciona Empaque">
              <template v-slot:label>
                <q-icon name="mdi-tag" color="secondary" size="24px" />
                Selecciona Empaque
              </template>
            </q-select>
            <q-input type="number" outlined class="q-mt-md" label="Cantidad" v-model="datos.cantidad">
              <template v-slot:label>
                <q-icon name="mdi-numeric" color="secondary" size="24px" />
                Cantidad
              </template>
            </q-input>
            <q-chip outline color="secondary" icon-right="mdi-weight-kilogram" class="q-mt-md" v-if="peso > 0">
              Peso Total: {{ peso }}
            </q-chip>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="CREAR" color="secondary" @click="emit('save')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  productos: Array,
  empaques: Array,
  action: String,
  prueba: Number,
  peso: Number,
  carrito: String,
});

const { datos, modal, prueba, action, productos, empaques, peso, carrito } =
  toRefs(props);
const emit = defineEmits(["close", "save", "buscar"]);
</script>

<style lang="scss">
.cart {
  width: 100%;
  height: 50px;
  background-color: $secondary;
  border-radius: 5px;
  color: #fff;
  display: flex;
  align-items: center;
  padding: 5px;

  .icon {
    width: 50px;
    height: 40px;
    background-color: #ffffff63;
    margin-right: 10px;
    border-radius: 5px;
    display: grid;
    place-items: center;
  }

  p {
    margin-top: 10px;
    font-size: 18px;
  }
}

.mensaje {
  width: 100%;
  height: auto;
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  border-radius: 5px;
  font-size: 15px;
  color: #4b4b4b;
  margin-top: 10px;
  align-items: center;

  p {
    margin-left: 10px;
    line-height: 17px;
  }
}

.info {
  border: 2px solid $info;
}

.warning {
  border: 2px solid $warning;
}

.error {
  border: 2px solid $negative;
}
</style>
