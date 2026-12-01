<script setup lang="ts">
import { cliente } from '../data/cliente'
import VideoMudo from './VideoMudo.vue'
</script>

<template>
  <section class="secao" aria-labelledby="quem-titulo">
    <div class="container quem">
      <div>
        <h2 id="quem-titulo" class="titulo-secao">Quem somos</h2>
        <!-- CONFIRMAR COM CLIENTE: história do casal e foto dos dois -->
        <p>{{ cliente.quemSomos.texto }}</p>
      </div>
      <div class="midia">
        <VideoMudo :fontes="cliente.quemSomos.video" :poster="cliente.quemSomos.poster" :alt="cliente.quemSomos.alt" :largura="478" :altura="598" nome="da grelha" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.quem { display: grid; gap: var(--e4); align-items: center; }
p { margin: 0; font-size: 1.25rem; }
.midia {
  width: 100%;
  max-width: 32rem;
  aspect-ratio: 4 / 5;
  margin-inline: auto;
  overflow: hidden;
  border-radius: var(--raio);
  box-shadow: var(--sombra-alta);
}
@media (min-width: 700px) {
  .quem { grid-template-columns: 1.15fr 0.85fr; }
  p { font-size: clamp(1.25rem, 0.9rem + 0.7vw, 1.625rem); }
}
</style>
