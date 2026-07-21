<template>
  <div class="history-item">
    <div class="history-item-icon">
      <q-icon
        :name="
          hist.id_material !== null
            ? 'mdi-checkbox-multiple-blank-circle'
            : 'mdi-package-variant'
        "
        size="24px"
        color="secondary"
      ></q-icon>
    </div>
    <div class="history-item-content">
      <div class="history-item-title">
        {{ hist.id_material === null ? hist.code_package : hist.code_material }}
      </div>
      <div class="history-item-destination">
        <q-icon name="mdi-arrow-down" color="green-5" size="16px"></q-icon>
        <q-icon name="mdi-file-tree" size="16px" class="q-mr-xs"></q-icon>
        {{ hist.name }}
      </div>
      <div class="history-item-details">
        <q-chip square dense class="history-chip">
          {{
            hist.id_material === null ? hist.name_package : hist.name_material
          }}/{{ hist.producto }}
        </q-chip>
        <q-chip outline dense color="secondary" class="q-ml-xs">
          {{ hist.amount }}kg
        </q-chip>
      </div>
      <div class="history-item-date text-grey-7">
        Fecha: {{ dateFormate(hist.created_at) }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { toRefs } from "vue";
import { dateFormate } from "src/filterDate";

const props = defineProps({
  hist: Object,
});

const { hist } = toRefs(props);
</script>

<style lang="scss" scoped>
$transition-speed: 0.3s;
.history-item {
  display: flex;
  padding: 10px;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 5px;
  transition: all $transition-speed;
  border: 1px solid #ddd;
  height: auto;
  min-height: 70px;
  position: relative;
  &:hover {
    background-color: #f0f0f0;
    transform: translateX(5px);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
  }

  .history-item-icon {
    margin-right: 10px;
    display: flex;
    align-items: flex-start;
    padding-top: 2px;
  }

  .history-item-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .history-item-title {
      font-weight: 600;
      color: $secondary;
      font-size: 14px;
      margin-bottom: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .history-item-destination {
      display: flex;
      align-items: center;
      margin-bottom: 4px;
      font-size: 12px;
      color: $grey-7;
    }

    .history-item-details {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-bottom: 2px;
      position: absolute;
      right: 5px;
      .history-chip {
        font-size: 11px;
        height: 20px;
        padding: 0 6px;
      }
    }

    .history-item-date {
      font-size: 11px;
      color: $grey-7;
      position: absolute;
      bottom: 5px;
      right: 5px;
    }
  }
}
</style>
