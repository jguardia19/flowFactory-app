<template>
  <div class="section data_usuario" v-if="client && client.nameClient">
    <div class="header-data">
      <div class="user-info">
        <q-avatar color="secondary" text-color="white" size="42px">
          {{ client.nameClient[0] }}
        </q-avatar>
        <h5 class="client-title">Información del Cliente</h5>
      </div>
      <q-btn
        round
        flat
        icon="mdi-pencil"
        color="warning"
        @click="emit('edit', client)"
      >
        <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
          Editar datos del Cliente
        </q-tooltip>
      </q-btn>
    </div>

    <div class="client-data-container">
      <div class="item-client">
        <q-icon class="icon" name="mdi-account"></q-icon>
        <div class="data-content">
          <span class="label">Nombre</span>
          <p>{{ client.nameClient }}</p>
        </div>
      </div>
      <div class="item-client">
        <q-icon class="icon" name="mdi-email"></q-icon>
        <div class="data-content">
          <span class="label">Correo</span>
          <p>{{ client.email || "No disponible" }}</p>
        </div>
      </div>
      <div class="item-client">
        <q-icon class="icon" name="mdi-phone"></q-icon>
        <div class="data-content">
          <span class="label">Teléfono</span>
          <p>{{ client.phone || "No disponible" }}</p>
        </div>
      </div>
      <div class="item-client">
        <q-icon class="icon" name="mdi-card-account-details"></q-icon>
        <div class="data-content">
          <span class="label">RFC</span>
          <p>{{ client.rfc || "No disponible" }}</p>
        </div>
      </div>
      <div class="item-client" v-if="client.bussinesName">
        <q-icon class="icon" name="mdi-domain"></q-icon>
        <div class="data-content">
          <span class="label">Razón Social</span>
          <p>{{ client.bussinesName }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, toRefs } from "vue";

const props = defineProps({
  client: Object,
});

const { client } = toRefs(props);

const emit = defineEmits(["edit"]);
</script>

<style lang="scss" scoped>
.data_usuario {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  padding: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;

  .header-data {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;

    .user-info {
      display: flex;
      align-items: center;

      .client-title {
        margin: 0 0 0 12px;
        font-size: 18px;
        font-weight: 500;
        color: $secondary;
      }
    }
  }

  .client-data-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .item-client {
    width: 100%;
    display: flex;
    align-items: flex-start;
    background-color: #f5f7fa;
    box-sizing: border-box;
    padding: 12px;
    border-radius: 8px;
    transition: all 0.2s ease;

    &:hover {
      background-color: rgba($secondary, 0.05);
      transform: translateY(-2px);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }

    .icon {
      font-size: 24px;
      margin-right: 12px;
      color: $secondary;
      margin-top: 2px;
    }

    .data-content {
      flex: 1;

      .label {
        font-size: 12px;
        color: $grey-7;
        display: block;
        margin-bottom: 2px;
      }

      p {
        font-size: 15px;
        margin: 0;
        font-weight: 500;
        color: $dark;
        word-break: break-word;
      }
    }
  }
}

// Modo oscuro
:deep(.body--dark) {
  .data_usuario {
    background-color: #1e1e1e;

    .header-data {
      .client-title {
        color: $primary;
      }
    }

    .item-client {
      background-color: #2c2c2c;

      &:hover {
        background-color: rgba($primary, 0.15);
      }

      .icon {
        color: $primary;
      }

      .data-content {
        .label {
          color: $grey-6;
        }

        p {
          color: #e0e0e0;
        }
      }
    }
  }
}
</style>
