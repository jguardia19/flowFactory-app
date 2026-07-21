<template>
  <q-dialog v-model="modal" persistent>
    <q-card class="modern-modal">
      <q-card-section class="header-section">
        <div class="text-h5">
          <q-icon name="mdi-calculator" class="q-mr-sm" />
          {{ accion === "sumar" ? "Agregar Cantidad" : "Restar Cantidad" }}
        </div>
        <q-btn
          flat
          round
          icon="mdi-close"
          @click="closeModal()"
          class="close-btn"
        >
          <q-tooltip>Cerrar</q-tooltip>
        </q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section class="content-section">
        <div class="quantity-status">
          <div class="quantity-info">
            <div class="quantity-label">Restante:</div>
            <div class="quantity-value" :class="{ 'text-negative': exc }">
              {{ quantity - agregado }}
            </div>
          </div>

          <q-chip
            v-if="exc"
            color="negative"
            text-color="white"
            icon="mdi-alert"
            class="error-chip"
          >
            Excede el restante
          </q-chip>
        </div>

        <div class="input-container">
          <input
            type="text"
            v-model="numero"
            :class="{ error: exc }"
            readonly
            class="quantity-input"
          />
        </div>

        <div class="keypad-container">
          <div
            class="number-key"
            v-for="(item, index) of numbers"
            :key="index"
            @click="emit('add', item)"
          >
            {{ item }}
          </div>
          <div class="delete-key" @click="emit('delete')">
            <q-icon name="mdi-backspace" size="24px" />
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="footer-section">
        <q-btn
          flat
          label="Cancelar"
          color="grey-7"
          @click="closeModal()"
          class="cancel-btn"
        />
        <q-btn
          :label="accion === 'sumar' ? 'Agregar' : 'Restar'"
          :color="accion === 'sumar' ? 'positive' : 'negative'"
          :icon="accion === 'sumar' ? 'mdi-plus' : 'mdi-minus'"
          :disable="exc || numero === '' || numero <= 0"
          @click="emit('save', numero)"
          class="action-btn"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, computed } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  quantity: Number,
  agregado: Number,
  numero: Number,
  exc: Boolean,
  action: String,
});

const { datos, modal, quantity, numero, exc, action } = toRefs(props);
const accion = computed(() => props.action);

const emit = defineEmits(["close", "add", "delete", "active", "save"]);

const numbers = [7, 8, 9, 4, 5, 6, 1, 2, 3, 0];

const closeModal = () => {
  emit("close");
};
</script>

<style lang="scss">
// Variables
$border-radius: 12px;
$transition-speed: 0.2s;
$box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);

.modern-modal {
  width: 90%;
  max-width: 450px;
  border-radius: $border-radius;
  overflow: hidden;
  box-shadow: $box-shadow;

  .header-section {
    background: linear-gradient(135deg, $primary 0%, $primary 15% 100%);
    color: white;
    padding: 16px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .text-h5 {
      font-weight: 500;
      display: flex;
      align-items: center;
    }

    .close-btn {
      margin-right: -8px;
      opacity: 0.8;
      transition: opacity $transition-speed;

      &:hover {
        opacity: 1;
        background-color: rgba(255, 255, 255, 0.2);
      }
    }
  }

  .content-section {
    padding: 24px;
    background-color: white;

    .quantity-status {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;

      .quantity-info {
        display: flex;
        align-items: center;
        gap: 8px;

        .quantity-label {
          font-size: 16px;
          font-weight: 500;
          color: #555;
        }

        .quantity-value {
          font-size: 20px;
          font-weight: 600;
          color: $secondary;

          &.text-negative {
            color: $negative;
          }
        }
      }

      .error-chip {
        margin: 0;
      }
    }

    .input-container {
      margin-bottom: 20px;

      .quantity-input {
        width: 100%;
        height: 70px;
        border: 2px solid $secondary;
        border-radius: 8px;
        padding: 10px 16px;
        font-size: 28px;
        text-align: right;
        background-color: #f9f9f9;
        color: $secondary;
        font-weight: 600;
        transition: border-color $transition-speed, box-shadow $transition-speed;

        &:focus {
          outline: none;
          border-color: $primary;
          box-shadow: 0 0 0 3px rgba($primary, 0.2);
        }

        &.error {
          border-color: $negative;
          color: $negative;
          box-shadow: 0 0 0 3px rgba($negative, 0.2);
        }
      }
    }

    .keypad-container {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 10px;

      .number-key,
      .delete-key {
        height: 70px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        font-size: 24px;
        font-weight: 500;
        cursor: pointer;
        transition: all $transition-speed;
        user-select: none;
      }

      .number-key {
        background-color: #f0f0f0;
        color: #333;
        border: 1px solid #e0e0e0;

        &:hover {
          background-color: darken(#f0f0f0, 5%);
          transform: translateY(-2px);
        }

        &:active {
          transform: translateY(0);
          background-color: darken(#f0f0f0, 10%);
        }
      }

      .delete-key {
        grid-column: span 3;
        background-color: #e8e8e8;
        color: #555;
        border: 1px solid #d8d8d8;

        &:hover {
          background-color: darken(#e8e8e8, 5%);
          transform: translateY(-2px);
        }

        &:active {
          transform: translateY(0);
          background-color: darken(#e8e8e8, 10%);
        }
      }
    }
  }

  .footer-section {
    padding: 12px 20px;
    background-color: #f5f5f5;

    .cancel-btn {
      margin-right: 8px;
    }

    .action-btn {
      font-weight: 500;
      padding: 8px 16px;
    }
  }
}

// Optimizaciones para tablets
@media (min-width: 600px) and (max-width: 1024px) {
  .modern-modal {
    max-width: 500px;

    .content-section {
      .keypad-container {
        gap: 16px;

        .number-key,
        .delete-key {
          height: 80px;
          font-size: 28px;
        }
      }
    }
  }
}

// Ajustes para modo oscuro
body.body--dark {
  .modern-modal {
    .content-section {
      background-color: #1d1d1d;

      .quantity-status {
        .quantity-info {
          .quantity-label {
            color: #bbb;
          }
        }
      }

      .input-container {
        .quantity-input {
          background-color: #2d2d2d;
          border-color: #444;
          color: white;

          &:focus {
            border-color: $primary;
            box-shadow: 0 0 0 3px rgba($primary, 0.3);
          }
        }
      }

      .keypad-container {
        .number-key {
          background-color: #2d2d2d;
          color: #eee;
          border-color: #444;

          &:hover {
            background-color: #3d3d3d;
          }

          &:active {
            background-color: #4d4d4d;
          }
        }

        .delete-key {
          background-color: #333;
          color: #eee;
          border-color: #444;

          &:hover {
            background-color: #3d3d3d;
          }

          &:active {
            background-color: #4d4d4d;
          }
        }
      }
    }

    .footer-section {
      background-color: #2d2d2d;
    }
  }
}
</style>
