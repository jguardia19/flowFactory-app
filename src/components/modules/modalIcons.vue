<template>
  <q-dialog v-model="modal">
    <q-card style="width: 700px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">Seleccione Icono</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black"
      >
        <div class="row">
          <div class="col-12">
            <div class="container-icons">
              <div
                class="item-icon"
                v-for="icon of icons"
                :key="icon.id"
                @click="emit('selected', icon.name_icon)"
              >
                <q-icon :name="icon.name_icon" size="25px"></q-icon>
              </div>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-separator />
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  icons: Array,
});

const { modal, icons } = toRefs(props);
const emit = defineEmits(["close", "selected", "updated"]);

const closeModal = () => {
  emit("close");
};
</script>

<style lang="scss">
.container-icons {
  width: 100%;
  height: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  .item-icon {
    width: 40px;
    height: 40px;
    border: 1px solid #d3d3d3;
    border-radius: 5px;
    display: grid;
    place-items: center;
    color: $primary;
    cursor: pointer;
    transition: all 0.5s;
    &:hover {
      background-color: $primary;
      .q-icon {
        color: white;
      }
    }
  }
}
</style>
