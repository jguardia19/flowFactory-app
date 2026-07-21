<template>
  <div class="container-coil">
    <p class="code">{{ data.code }}</p>
    <p class="peso">
      <q-icon name="mdi-weight-kilogram"></q-icon>{{ data.weight }} kg
    </p>
    <p class="ancho">
      <q-icon name="mdi-arrow-expand-horizontal"></q-icon>{{ data.wide }} cm
    </p>
    <p class="caliper">
      <span>
        <q-icon name="mdi-disc"></q-icon>
        {{ data.caliber }}
      </span>
      <span class="q-ml-sm">
        <q-icon name="mdi-layers"></q-icon>
        {{ data.layer }} Capas
      </span>
    </p>
    <q-icon name="mdi-checkbox-multiple-blank-circle" class="coil"></q-icon>
  </div>
</template>

<script setup>
import { toRefs } from "vue";

const props = defineProps({
  data: Object,
});

const { data } = toRefs(props);
</script>

<style lang="scss">
$card-border-radius: 12px;
$transition-speed: 0.3s;
// Estilos para el componente itemMaterialBobina (si necesitas sobrescribir)
.container-coil {
  background-color: white;
  border-radius: $card-border-radius;
  padding: 16px;
  width: 220px;
  height: auto;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 6px;
    height: 100%;
    background: linear-gradient(to bottom, $primary, $secondary);
  }

  .code {
    font-weight: 600;
    color: $primary;
    font-size: 16px;
    margin-bottom: 12px;
    padding-bottom: 8px;
    border-bottom: 1px dashed rgba(0, 0, 0, 0.1);
  }

  .peso,
  .ancho,
  .caliper {
    display: flex;
    align-items: center;
    margin-bottom: 6px;
    font-size: 14px;
    color: $grey-8;

    .q-icon {
      margin-right: 8px;
      color: $secondary;
    }
  }

  .coil {
    position: absolute;
    right: 10px;
    top: 10px;
    font-size: 24px;
    color: $primary;
    opacity: 0.8;
  }
}
</style>
