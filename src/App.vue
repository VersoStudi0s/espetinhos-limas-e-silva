<script setup lang="ts">
import Hero from './components/Hero.vue'
import Cardapio from './components/Cardapio.vue'
import QuemSomos from './components/QuemSomos.vue'
import Eventos from './components/Eventos.vue'
import ComoEncomendar from './components/ComoEncomendar.vue'
import Rodape from './components/Rodape.vue'
import BotaoWhatsApp from './components/BotaoWhatsApp.vue'
</script>

<template>
  <Hero />
  <main>
    <Cardapio />
    <QuemSomos />
    <Eventos />
    <ComoEncomendar />
  </main>
  <Rodape />
  <BotaoWhatsApp />
</template>
