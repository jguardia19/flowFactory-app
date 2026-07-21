<template>
  <q-dialog v-model="modelValue" :persistent="persistent">
    <q-card :style="cardStyle">
      <q-card-section v-if="title" class="bg-primary text-white">
        <div class="row items-center justify-between">
          <div class="text-h6">
            <q-icon v-if="icon" :name="icon" class="q-mr-sm" />
            {{ title }}
          </div>
          <q-btn flat round dense icon="mdi-close" @click="$emit('update:modelValue', false)" />
        </div>
      </q-card-section>

      <q-separator v-if="title" />

      <q-card-section :class="contentClass">
        <slot />
      </q-card-section>

      <q-separator v-if="$slots.actions" />

      <q-card-actions v-if="$slots.actions" align="right" class="q-pa-md">
        <slot name="actions" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed, toRefs } from 'vue';
const props = defineProps({
  modelValue: Boolean,
  title: String,
  icon: String,
  width: { type: String, default: '500px' },
  maxWidth: { type: String, default: '90vw' },
  persistent: { type: Boolean, default: true },
  contentClass: String,
});

const { modelValue, title, icon, width, maxWidth, persistent, contentClass } = toRefs(props);

defineEmits(['update:modelValue']);

const cardStyle = computed(() => ({
  width: props.width,
  maxWidth: props.maxWidth,
}));
</script>
