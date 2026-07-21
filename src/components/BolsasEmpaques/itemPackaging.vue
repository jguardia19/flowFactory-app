<template>
  <div class="packaging-item">
    <div class="packaging-icon">
      <div class="packaging-icon-circle">
        <q-icon name="mdi-package-variant" size="28px" />
      </div>
    </div>

    <div class="packaging-content">
      <div class="packaging-code">
        {{ data.code }}
      </div>

      <div class="packaging-weight">
        <span v-if="data.amount">{{ data.amount }}</span>
        <span v-else>0</span>
        <span class="q-ml-xs"> {{ getUnidad(data.type) }}</span>
      </div>

      <q-btn round flat color="secondary" icon="mdi-plus-circle" class="packaging-add-btn" size="sm" />
    </div>
  </div>
</template>

<script setup>
import { defineProps, toRefs } from "vue";

const props = defineProps({
  data: Array,
});

const { data } = toRefs(props);

const getUnidad = (id) => {
  if (id === 1) return "Pz";
  if (id === 2) return "KG";
  if (id === 3) return "TON";
  if (id === 4) return "Metros";
  return "";
};
</script>

<style lang="scss" scoped>
// Variables
$card-border-radius: 12px;
$transition-speed: 0.3s;

.packaging-item {
  width: 250px;
  height: 100px;
  background-color: #fff;
  display: flex;
  border-radius: $card-border-radius;
  cursor: pointer;
  transition: all $transition-speed;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
  overflow: hidden;
  position: relative;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: translateY(-4px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  .packaging-icon {
    width: 35%;
    height: 100%;
    display: grid;
    place-items: center;
    background: linear-gradient(90deg, rgb(32, 139, 215) 0%, rgb(175, 210, 235) 100%);

    .packaging-icon-circle {
      width: 50px;
      height: 50px;
      background: #0967AB;
      background: linear-gradient(90deg, rgba(9, 103, 171, 1) 0%, rgba(64, 154, 218, 1) 50%);
      display: grid;
      place-items: center;
      color: #fff;
      border-radius: 50%;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }
  }

  .packaging-content {
    width: 65%;
    height: 100%;
    position: relative;
    padding: 12px;

    .packaging-code {
      width: 90%;
      background-color: $primary;
      color: #fff;
      text-align: center;
      padding: 4px 8px;
      border-radius: 4px;
      font-weight: 500;
      font-size: 14px;
      margin-bottom: 12px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .packaging-weight {
      display: flex;
      align-items: center;
      font-size: 16px;
      font-weight: 500;
      color: $secondary;
    }

    .packaging-add-btn {
      position: absolute;
      right: 8px;
      bottom: 8px;
      opacity: 0;
      transition: opacity $transition-speed;
    }
  }

  &:hover .packaging-add-btn {
    opacity: 1;
  }
}
</style>
