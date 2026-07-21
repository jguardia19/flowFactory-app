<template>
  <q-dialog v-model="modal">
    <q-card style="width: 1000px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">SALIDA DE:</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black"
      >
        <div class="row">
          <div class="col-7">
            <div class="container-lines">
              <div
                class="item-production-line"
                v-for="prod of LineProduction"
                :key="prod.id"
              >
                <div class="icon">
                  <img
                    src="../../../public/icon-production-line-white.png"
                    alt=""
                  />
                </div>
                <div class="content">
                  <p>{{ prod.name }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-5">
            <div class="container-amount">
              <input type="text" />
            </div>
            <div class="container-teclado">
              <div class="btn-number">7</div>
              <div class="btn-number">8</div>
              <div class="btn-number">9</div>
              <div class="btn-number">4</div>
              <div class="btn-number">5</div>
              <div class="btn-number">6</div>
              <div class="btn-number">1</div>
              <div class="btn-number">2</div>
              <div class="btn-number">3</div>
              <div class="btn-number">.</div>
              <div class="btn-cero">0</div>
              <div class="btn-number">x</div>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="agregar" color="secondary" @click="emit('save')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  LineProduction: Array,
});

const { datos, modal, LineProduction } = toRefs(props);

const emit = defineEmits(["close"]);
</script>

<style lang="scss">
.container-lines {
  width: 100%;
  height: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  .item-production-line {
    width: 48%;
    height: 70px;
    background: rgb(1, 121, 111);
    background: linear-gradient(
      0deg,
      rgba(1, 121, 111, 1) 0%,
      rgba(96, 175, 200, 1) 100%
    );
    display: flex;
    border-radius: 8px;
    cursor: pointer;
    .icon {
      width: 30%;
      display: grid;
      place-items: center;
    }
    .content {
      width: 75%;
      height: 100%;
      border-left: 1px dashed #fff;
      display: grid;
      place-items: center;
      p {
        color: #fff;
        text-transform: capitalize;
        font-size: 22px;
        margin: 0px;
      }
    }
  }
}

.container-teclado {
  width: 90%;
  margin: auto;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  height: 400px;
  gap: 15px;
  .btn-number,
  .btn-cero {
    width: 30%;
    height: 80px;
    border: 2px solid $secondary;
    border-radius: 10px;
    background-color: #e8e5e5;
    display: grid;
    place-items: center;
    font-size: 25px;
    color: $secondary;
  }
}

.container-amount {
  width: 90%;
  margin: auto;
  display: flex;
  margin-bottom: 10px;
  input {
    width: 100%;
    height: 60px;
    border: 2px solid $secondary;
    border-radius: 10px;
  }
}
</style>
