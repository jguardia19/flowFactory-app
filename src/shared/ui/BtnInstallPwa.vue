<template>
  <q-btn v-if="showInstallButton" label="Instalar Aplicación" color="primary" icon="download"
    class="q-mt-md btn-install" @click="installPwa" />
</template>

<script setup>
import { ref, onMounted } from 'vue'

const showInstallButton = ref(false)
let deferredPrompt = null

onMounted(() => {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt = e
    showInstallButton.value = true
  })
})

function installPwa() {
  if (!deferredPrompt) return

  deferredPrompt.prompt()

  deferredPrompt.userChoice.then((choiceResult) => {
    if (choiceResult.outcome === 'accepted') {
      console.log('App instalada')
    } else {
      console.log('Instalación cancelada')
    }
    deferredPrompt = null
    showInstallButton.value = false
  })
}
</script>
<style lang="scss">
.btn-install {
  position: absolute;
  bottom: 2px;
  z-index: 5;
}
</style>
