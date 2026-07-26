<template>
  <div class="error-not-found fullscreen flex flex-center">
    <div class="error-not-found__atmosphere" aria-hidden="true" />

    <div class="error-not-found__content text-center">
      <img class="error-not-found__logo" src="../../public/logo_flowfactory_white.svg" alt="Flow Factory" />

      <p class="error-not-found__code">404</p>
      <h1 class="error-not-found__title">Página no encontrada</h1>
      <p class="error-not-found__message">
        La ruta que buscas no existe o ya no está disponible.
      </p>

      <q-btn class="error-not-found__btn q-mt-lg" color="white" text-color="primary" unelevated no-caps icon="mdi-home"
        label="Volver a inicio" to="/" />
    </div>
  </div>
</template>

<script setup>
defineOptions({
  name: "ErrorNotFound",
});
</script>

<style lang="scss" scoped>
.error-not-found {
  position: relative;
  overflow: hidden;
  background: linear-gradient(160deg, #075a96 0%, #0967ab 42%, #0a4f82 100%);
  color: #fff;
  padding: 24px;

  &__atmosphere {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      radial-gradient(circle at 12% 18%, rgba(255, 255, 255, 0.12) 0%, transparent 42%),
      radial-gradient(circle at 88% 78%, rgba(0, 0, 0, 0.18) 0%, transparent 45%);
  }

  &__content {
    position: relative;
    z-index: 1;
    max-width: 480px;
    width: 100%;
  }

  &__logo {
    width: min(260px, 70vw);
    height: auto;
    margin-bottom: 28px;
    opacity: 0.95;
    filter: brightness(0) invert(1);
    animation: error-fade-up 0.55s ease-out both;
  }

  &__code {
    margin: 0;
    font-size: clamp(4.5rem, 14vw, 7rem);
    font-weight: 700;
    line-height: 1;
    letter-spacing: 0.04em;
    opacity: 0.92;
    animation: error-fade-up 0.55s ease-out 0.08s both;
  }

  &__title {
    margin: 12px 0 0;
    font-size: clamp(1.35rem, 3.5vw, 1.85rem);
    font-weight: 600;
    letter-spacing: 0.01em;
    animation: error-fade-up 0.55s ease-out 0.14s both;
  }

  &__message {
    margin: 10px auto 0;
    max-width: 360px;
    font-size: 1rem;
    line-height: 1.5;
    opacity: 0.78;
    animation: error-fade-up 0.55s ease-out 0.2s both;
  }

  &__btn {
    min-width: 180px;
    font-weight: 600;
    border-radius: 8px;
    animation: error-fade-up 0.55s ease-out 0.26s both;
  }
}

@keyframes error-fade-up {
  from {
    opacity: 0;
    transform: translateY(14px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
