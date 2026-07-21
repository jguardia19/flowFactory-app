<template>
  <transition
    enter-active-class="animate__animated animate__fadeInDown"
    leave-active-class="animate__animated animate__fadeOutUp"
    mode="out-in"
  >
    <div class="notification-container" v-if="notification.active">
      <div
        class="notification-card"
        :class="{
          'notification-success': notification.status === 'success',
          'notification-warning': notification.status === 'warning',
          'notification-error': notification.status === 'error',
          'notification-info': notification.status === 'info',
        }"
      >
        <div class="notification-icon">
          <q-icon :name="notification.icon" size="28px"></q-icon>
        </div>

        <div class="notification-content">
          <div class="notification-message">
            {{ notification.textNotification }}
          </div>
        </div>

        <div class="notification-close">
          <q-btn
            flat
            round
            dense
            icon="mdi-close"
            @click="notification.setDesactiveNotification()"
          />
        </div>

        <div class="notification-progress-bar"></div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
import { onMounted } from "vue";

const notification = useNotificationAppStore();
</script>

<style lang="scss">
// Variables
$notification-border-radius: 8px;
$notification-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
$notification-width: 360px;
$notification-height: 72px;
$notification-z-index: 9998;
$notification-animation-duration: 4s;

// Colores
$success-gradient: linear-gradient(135deg, #28a745, #20c997);
$warning-gradient: linear-gradient(135deg, #ffc107, #fd7e14);
$error-gradient: linear-gradient(135deg, #dc3545, #c9302c);
$info-gradient: linear-gradient(135deg, #17a2b8, #0056b3);

.notification-container {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: $notification-z-index;
  max-width: 90vw;
}

.notification-card {
  position: relative;
  width: $notification-width;
  min-height: $notification-height;
  border-radius: $notification-border-radius;
  box-shadow: $notification-shadow;
  display: flex;
  align-items: center;
  overflow: hidden;
  background-color: #fff;

  // Variantes de color
  &.notification-success {
    background: $success-gradient;
    .notification-icon,
    .notification-content,
    .notification-close {
      color: white;
    }
  }

  &.notification-warning {
    background: $warning-gradient;
    .notification-icon,
    .notification-content,
    .notification-close {
      color: white;
    }
  }

  &.notification-error {
    background: $error-gradient;
    .notification-icon,
    .notification-content,
    .notification-close {
      color: white;
    }
  }

  &.notification-info {
    background: $info-gradient;
    .notification-icon,
    .notification-content,
    .notification-close {
      color: white;
    }
  }

  // Icono
  .notification-icon {
    padding: 0 16px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  // Contenido
  .notification-content {
    flex: 1;
    padding: 12px 0;

    .notification-message {
      font-size: 15px;
      font-weight: 500;
      line-height: 1.4;
    }
  }

  // Botón de cerrar
  .notification-close {
    padding: 0 8px;
    opacity: 0.8;
    transition: opacity 0.2s;

    &:hover {
      opacity: 1;
    }
  }

  // Barra de progreso
  .notification-progress-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 3px;
    background-color: rgba(255, 255, 255, 0.3);
    width: 100%;

    &::after {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      width: 100%;
      background-color: rgba(255, 255, 255, 0.7);
      animation: progress-animation $notification-animation-duration linear
        forwards;
    }
  }
}

// Animación de la barra de progreso
@keyframes progress-animation {
  0% {
    width: 100%;
  }
  100% {
    width: 0%;
  }
}

// Estilos para modo oscuro
body.body--dark {
  .notification-card {
    background-color: #2d2d2d;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
}
</style>
