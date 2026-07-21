<template>
  <q-dialog v-model="modal">
    <q-card style="width: 600px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">{{ title }}</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12">
            <q-input outlined v-model="datos.name_user" label-slot>
              <template v-slot:label>
                <div class="row items-center all-pointer-events">
                  <q-icon class="q-mr-xs" color="secondary" size="24px" name="mdi-account" />
                  Nombre de Usuario:
                  <q-tooltip class="bg-grey-8" :offset="[0, 8]">Nombre de Usuario:</q-tooltip>
                </div>
              </template>
            </q-input>
            <q-input outlined v-model="datos.lastname_user" label-slot class="q-mt-lg">
              <template v-slot:label>
                <div class="row items-center all-pointer-events">
                  <q-icon class="q-mr-xs" color="secondary" size="24px" name="mdi-account" />
                  Apellido del Usuario:
                  <q-tooltip class="bg-grey-8" :offset="[0, 8]">Apellido del Usuario:</q-tooltip>
                </div>
              </template>
            </q-input>
            <q-input outlined v-model="datos.email_user" label-slot class="q-mt-lg" suffix="@cc.com">
              <template v-slot:label>
                <div class="row items-center all-pointer-events">
                  <q-icon class="q-mr-xs" color="secondary" size="24px" name="mail" />
                  Email de Usuario
                  <q-tooltip class="bg-grey-8" :offset="[0, 8]">Email de Usuario</q-tooltip>
                </div>
              </template>
            </q-input>
            <q-input :type="datos.isPwd ? 'password' : 'text'" v-model="datos.password" outlined label=""
              class="q-mt-lg" v-if="action === 'add'">
              <template v-slot:label>
                <q-icon name="mdi-lock" color="secondary" size="24px" />
                Contraseña
              </template>
              <template v-slot:append>
                <q-icon :name="datos.isPwd ? 'visibility_off' : 'visibility'" class="cursor-pointer"
                  @click="datos.isPwd = !datos.isPwd" color="secondary" size="24px" />
              </template>
            </q-input>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="agregar" color="secondary" @click="emit('save')" v-if="action === 'add'" />
        <q-btn label="editar" color="warning" @click="emit('updated')" v-else />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  title: String,
  action: String,
});

const { datos, modal, title, action } = toRefs(props);

const emit = defineEmits(["close", "save", "updated"]);
</script>

<style lang="scss"></style>
