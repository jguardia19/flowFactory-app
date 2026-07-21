<template>
  <q-item clickable :to="props.rute">
    <q-item-section avatar>
      <q-icon
        v-if="props.icon"
        :name="props.icon"
        :size="props.mini ? '24px' : '24px'"
      >
        <q-tooltip
          anchor="center right"
          self="center right"
          :offset="[10, 0]"
          class="bg-amber text-black"
        >
          {{ props.name }}
        </q-tooltip>
      </q-icon>
    </q-item-section>

    <q-item-section v-if="!props.mini">
      <q-item-label>{{ props.name }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup>
defineOptions({
  name: "EssentialLink",
});

const props = defineProps({
  name: {
    type: String,
    required: true,
  },

  rute: {
    type: String,
    default: "",
  },

  icon: {
    type: String,
    default: "",
  },
  rol: {
    type: String,
    default: "",
  },
  mini: {
    type: Boolean,
    default: false,
  },
});
</script>
