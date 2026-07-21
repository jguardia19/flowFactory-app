<template>
  <q-dialog v-model="modal" maximized persistent>
    <q-card class="touch-modal">
      <q-card-section class="bg-primary text-white header-section">
        <div class="text-h5 header-title">
          <q-icon name="mdi-package-variant-plus" size="28px" class="q-mr-sm" />
          {{ $t("register_production") }}:
          <span class="product-info"
            >{{ producto.code }} - {{ producto.name }}</span
          >
        </div>
        <q-btn
          flat
          round
          size="lg"
          icon="mdi-close"
          @click="closeModal()"
          class="close-btn"
        ></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section class="modal-content bg-grey-1">
        <div class="row q-col-gutter-lg">
          <!-- Columna izquierda - Información del producto -->
          <div class="col-12 col-md-7">
            <q-card flat class="form-section">
              <!-- Sección de escaneo de carrito -->
              <div class="scan-section q-mb-md">
                <div class="section-title">
                  <q-icon
                    name="mdi-barcode"
                    size="24px"
                    class="q-mr-sm text-secondary"
                  />
                  <span>Escanear {{ $t("transport_cart") }}</span>
                </div>

                <div class="scan-content">
                  <div
                    class="scan-action"
                    v-if="status === ''"
                    @click="activeScanner()"
                  >
                    <q-icon
                      name="mdi-barcode-scan"
                      size="60px"
                      color="primary"
                    ></q-icon>
                    <div class="scan-label">Codigo de Barras</div>
                  </div>

                  <div class="scan-loading" v-else-if="status === 'escaneando'">
                    <img
                      src="../../assets/barcode-scan.gif"
                      alt=""
                      width="120"
                    />
                    <div class="scan-label">Escaneando...</div>
                    <q-btn
                      color="negative"
                      class="q-mt-md cancel-scan-btn"
                      icon="mdi-close-circle"
                      label="Cancelar Escaner"
                      @click="emit('cancelScanning')"
                    />
                  </div>

                  <div class="scan-result" v-else>
                    <q-chip
                      size="lg"
                      outline
                      icon-right="mdi-dolly"
                      color="secondary"
                      class="cart-chip"
                    >
                      {{ codigoCart }}
                    </q-chip>
                    <q-btn
                      color="negative"
                      class="q-mt-md cancel-scan-btn"
                      icon="mdi-close-circle"
                      label="Cancelar Escaner"
                      @click="emit('cancelScanning')"
                    />
                  </div>

                  <input
                    type="text"
                    id="scanner"
                    class="hidden-input"
                    v-model="codigo"
                    @keypress.enter="escaneando()"
                  />
                </div>
              </div>

              <!-- Campos de formulario -->
              <div class="form-fields">
                <div class="form-field">
                  <div class="field-label">
                    <q-icon
                      name="mdi-cogs"
                      size="24px"
                      class="q-mr-sm text-secondary"
                    />
                    <span>{{ $t("production_line") }}</span>
                  </div>
                  <q-select
                    outlined
                    :options="LineProduction"
                    option-value="id"
                    option-label="name"
                    emit-value
                    map-options
                    v-model="datos.production_line_id"
                    :label="$t('select')"
                    class="touch-select"
                    popup-content-class="touch-popup"
                  >
                    <template v-slot:selected>
                      <div class="selected-item">
                        <q-icon
                          name="mdi-cogs"
                          color="secondary"
                          size="24px"
                          class="q-mr-sm"
                        />
                        <span v-if="datos.production_line_id">
                          {{
                            getSelectedLabel(
                              LineProduction,
                              datos.production_line_id
                            )
                          }}
                        </span>
                        <span v-else class="text-grey-6">{{
                          $t("select")
                        }}</span>
                      </div>
                    </template>
                  </q-select>
                </div>

                <div class="form-field">
                  <div class="field-label">
                    <q-icon
                      name="mdi-package-variant"
                      size="24px"
                      class="q-mr-sm text-secondary"
                    />
                    <span>{{ $t("packing") }}</span>
                  </div>
                  <q-select
                    outlined
                    :options="brands"
                    option-value="id"
                    option-label="name"
                    emit-value
                    map-options
                    v-model="datos.packagings_id"
                    :label="$t('select')"
                    class="touch-select"
                    popup-content-class="touch-popup"
                  >
                    <template v-slot:selected>
                      <div class="selected-item">
                        <q-icon
                          name="mdi-package-variant"
                          color="secondary"
                          size="24px"
                          class="q-mr-sm"
                        />
                        <span v-if="datos.packagings_id">
                          {{ getSelectedLabel(brands, datos.packagings_id) }}
                        </span>
                        <span v-else class="text-grey-6">{{
                          $t("select")
                        }}</span>
                      </div>
                    </template>
                  </q-select>
                </div>

                <div class="form-field">
                  <div class="field-label">
                    <q-icon
                      name="mdi-package-variant-closed"
                      size="24px"
                      class="q-mr-sm text-secondary"
                    />
                    <span>{{ $t("packages") }}</span>
                  </div>
                  <q-input
                    outlined
                    readonly
                    v-model="datos.quantity"
                    class="touch-input quantity-input"
                  >
                    <template v-slot:prepend>
                      <q-icon
                        name="mdi-package-variant-closed"
                        color="secondary"
                        size="24px"
                      />
                    </template>
                  </q-input>
                </div>

                <div class="form-field">
                  <div class="field-label">
                    <q-icon
                      name="mdi-weight-kilogram"
                      size="24px"
                      class="q-mr-sm text-secondary"
                    />
                    <span>{{ $t("weight") }} (kg)</span>
                  </div>
                  <q-input
                    outlined
                    readonly
                    v-model="peso"
                    suffix="Kg"
                    class="touch-input"
                  >
                    <template v-slot:prepend>
                      <q-icon
                        name="mdi-weight-kilogram"
                        color="secondary"
                        size="24px"
                      />
                    </template>
                  </q-input>
                </div>
              </div>
            </q-card>
          </div>

          <!-- Columna derecha - Teclado numérico -->
          <div class="col-12 col-md-5">
            <q-card flat class="keypad-section">
              <div class="keypad-title">
                <q-icon
                  name="mdi-numeric"
                  size="24px"
                  class="q-mr-sm text-secondary"
                />
                <span>Agrega Cantidad</span>
              </div>

              <div class="container-teclado">
                <div
                  class="btn-number"
                  v-for="(item, index) of numbers"
                  :key="index"
                  @click="emit('add', item)"
                >
                  {{ item }}
                </div>
                <div class="btn-cero" @click="emit('delete')">
                  <q-icon name="mdi-backspace" size="32px" />
                </div>
              </div>
              <div class="form-field">
                <div class="field-label">
                  <q-icon
                    name="mdi-tag"
                    size="24px"
                    class="q-mr-sm text-secondary"
                  />
                  <span>{{ $t("product") }}</span>
                </div>
                <div class="product-chip-container">
                  <q-chip outline color="secondary" class="product-chip">
                    <q-avatar>
                      <q-icon name="mdi-package" color="secondary" />
                    </q-avatar>
                    <span>{{ producto.name }}</span>
                  </q-chip>
                </div>
              </div>
            </q-card>
          </div>
        </div>

        <!-- Mensaje de error -->
        <div class="row q-mt-md" v-if="errorCart">
          <div class="col-12">
            <div class="error-message">
              <q-icon name="mdi-alert" size="24px" class="q-mr-sm" />
              <span>{{ msjAlert }}</span>
            </div>
          </div>
        </div>

        <!-- Botones de acción -->
        <div class="row q-mt-xl">
          <div class="col-12 action-buttons">
            <q-btn
              :label="$t('cancel')"
              icon="mdi-cancel"
              color="negative"
              class="action-btn"
              size="lg"
              @click="closeModal()"
            ></q-btn>
            <q-btn
              :label="$t('confirm')"
              icon="mdi-check"
              color="positive"
              class="action-btn"
              size="lg"
              @click="emit('save')"
            ></q-btn>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { api } from "src/boot/axios";
import { onMounted, ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  LineProduction: Array,
  producto: Object,
  peso: Number,
  brands: Object,
  status: String,
  errorCart: Boolean,
  msjAlert: String,
  codigoCart: String,
});

const {
  datos,
  modal,
  LineProduction,
  peso,
  status,
  errorCart,
  msjAlert,
  codigoCart,
  brands,
} = toRefs(props);

const emit = defineEmits([
  "close",
  "add",
  "delete",
  "active",
  "save",
  "setScanner",
  "activeScanner",
  "cancelScanning",
]);

const codigo = ref("");

const numbers = [7, 8, 9, 4, 5, 6, 1, 2, 3, 0];

const closeModal = () => {
  emit("close");
};

const activeScanner = () => {
  document.getElementById("scanner").focus();
  emit("activeScanner");
};

const escaneando = () => {
  emit("setScanner", codigo.value);
  codigo.value = "";
};

// Función para obtener la etiqueta seleccionada
const getSelectedLabel = (options, value) => {
  if (!options || !Array.isArray(options)) return "";
  const option = options.find((opt) => opt.id === value);
  return option ? option.name : "";
};
</script>

<style lang="scss">
.touch-modal {
  border-radius: 12px;
  overflow: hidden;

  .header-section {
    padding: 20px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .header-title {
      display: flex;
      align-items: center;
      font-weight: 500;

      .product-info {
        font-weight: 600;
        margin-left: 8px;
      }
    }

    .close-btn {
      width: 56px;
      height: 56px;
    }
  }

  .modal-content {
    padding: 24px;
    max-height: calc(100vh - 80px);
    overflow-y: auto;
  }
}

.form-section,
.keypad-section {
  height: 100%;
  border-radius: 12px;
  background-color: white;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.scan-section {
  background-color: #f8f8f8;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 24px;

  .section-title {
    font-size: 20px;
    font-weight: 500;
    color: $secondary;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
  }

  .scan-content {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 120px;

    .scan-action,
    .scan-loading,
    .scan-result {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;

      .scan-label {
        margin-top: 12px;
        font-size: 16px;
        color: $grey-7;
      }
    }

    .scan-action {
      cursor: pointer;
      padding: 20px;
      border-radius: 12px;
      transition: all 0.2s ease;

      &:hover {
        background-color: rgba(0, 0, 0, 0.03);
      }

      &:active {
        background-color: rgba(0, 0, 0, 0.05);
      }
    }

    .cart-chip {
      font-size: 22px;
      height: 50px;
      padding: 0 20px;
    }

    .cancel-scan-btn {
      min-width: 160px;
      height: 48px;
      font-size: 16px;
      font-weight: 500;
      border-radius: 24px;
    }
  }
}

.form-fields {
  display: flex;
  flex-direction: column;
  gap: 20px;

  .form-field {
    .field-label {
      font-size: 18px;
      font-weight: 500;
      color: $secondary;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
    }
  }
}

.touch-select,
.touch-input {
  .q-field__control {
    height: 56px;
  }

  .q-field__marginal {
    height: 56px;
  }
}

.touch-popup {
  .q-item {
    min-height: 48px;
    font-size: 16px;
  }
}

.selected-item {
  display: flex;
  align-items: center;
  height: 32px;
  font-size: 16px;
}

.product-chip-container {
  display: flex;
  align-items: center;

  .product-chip {
    height: 48px;
    font-size: 18px;
    padding: 0 16px;
  }
}

.keypad-section {
  display: flex;
  flex-direction: column;

  .keypad-title {
    font-size: 20px;
    font-weight: 500;
    color: $secondary;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
  }
}

.container-teclado {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  flex: 1;
  align-content: baseline;

  .btn-number,
  .btn-cero {
    border-radius: 12px;
    display: grid;
    place-items: center;
    font-size: 28px;
    font-weight: 500;
    color: $secondary;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    user-select: none;

    &:active {
      transform: scale(0.98);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }
  }

  .btn-number {
    width: calc(33.33% - 8px);
    height: 80px;
    background-color: white;
    border: 2px solid $secondary;

    &:hover {
      background-color: rgba($secondary, 0.1);
    }

    &:active {
      background-color: rgba($secondary, 0.2);
    }
  }

  .btn-cero {
    width: calc(66.66% - 4px);
    height: 80px;
    background-color: #f5f5f5;
    border: 2px solid #e0e0e0;

    &:hover {
      background-color: #e8e8e8;
    }

    &:active {
      background-color: #e0e0e0;
    }
  }
}

.quantity-input {
  font-size: 22px;
  font-weight: 500;
}

.error-message {
  width: 100%;
  background-color: #ffebee;
  border: 1px solid #ffcdd2;
  border-left: 4px solid $negative;
  color: #d32f2f;
  padding: 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  font-size: 16px;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  gap: 20px;

  .action-btn {
    flex: 1;
    height: 64px;
    font-size: 18px;
    font-weight: 500;
    border-radius: 12px;
  }
}

.hidden-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

@media (max-width: 768px) {
  .touch-modal .modal-content {
    padding: 16px;
  }

  .form-section,
  .keypad-section {
    padding: 16px;
    margin-bottom: 20px;
  }

  .container-teclado {
    .btn-number,
    .btn-cero {
      height: 70px;
    }
  }

  .action-buttons .action-btn {
    height: 56px;
  }
}
</style>
