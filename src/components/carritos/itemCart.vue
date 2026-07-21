<template>
  <div class="container-carts__item-cart">
    <div class="container-carts__item-cart__icon">
      <div class="container-carts__item-cart__icon__detail">
        <q-icon name="mdi-dolly"></q-icon>
      </div>
    </div>
    <div class="container-carts__item-cart__content">


      <q-chip class="status" outline square color="secondary" v-if="item.tranferred === 0">
        Ocupado
      </q-chip>
      <q-chip class="status" square text-color="white" color="negative"
        v-else-if="item.tranferred === null && item.status === 0">
        Inactivo
      </q-chip>
      <q-chip class="status" v-else outline square color="positive">
        Disponible
      </q-chip>
      <span class="name-cart" :class="item.status === 0 ? 'text-negative' : 'text-secondary'">
        {{ item.cod_cart }}
      </span>
      <div class="detail" v-if="item.tranferred === 0">
        <span>
          <q-icon name="mdi-package-variant" color="secondary" size="20px"></q-icon>
        </span>
        <q-icon name="mdi-arrow-right-bold-outline" color="primary"></q-icon>
        <span> {{ item.production_line_name }} </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { toRefs } from "vue";

const props = defineProps({
  item: Object,
});

const { item } = toRefs(props);
</script>

<style lang="scss"></style>
