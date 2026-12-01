<script setup lang="ts">
import { cliente } from '../data/cliente'
import { useSeletorWhatsApp } from '../composables/useSeletorWhatsApp'
import VideoMudo from './VideoMudo.vue'

const { abrir } = useSeletorWhatsApp()
</script>

<template>
  <header class="hero" data-hero>
    <div class="midia">
      <VideoMudo :fontes="cliente.hero.video" :poster="cliente.hero.poster" :alt="cliente.hero.posterAlt" :largura="478" :altura="850" nome="do topo" prioridade />
    </div>

    <div class="texto container">
      <h1>
        <span class="linha-1">Espetinhos </span>
        <span class="linha-2">Limas e Silva</span>
      </h1>
      <p class="slogan">{{ cliente.slogan }}</p>
      <button type="button" class="botao" aria-haspopup="dialog" @click="abrir">Faça sua encomenda</button>
      <p class="apoio">Encomendas, eventos e festas em {{ cliente.cidade }}</p>
    </div>
  </header>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  display: grid;
  align-items: end;
  min-height: 100svh;
  padding-block: var(--e5) var(--e4);
  overflow: hidden;
  background: var(--brasa);
}
.midia { position: absolute; inset: 0; z-index: -1; }
.midia :deep(img), .midia :deep(video) { object-position: 50% 62%; filter: saturate(1.1) contrast(1.05); }
/* película: garante o contraste do texto sobre qualquer quadro */
.midia::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(in oklch to top, var(--brasa) 4%, oklch(0.18 0.015 40 / 0.86) 45%, oklch(0.18 0.015 40 / 0.62) 70%, oklch(0.18 0.015 40 / 0.25));
}
.texto { text-shadow: 0 2px 12px oklch(0.08 0.02 40 / 0.8); }
h1 { margin: 0; line-height: 1.02; text-transform: uppercase; }
h1 span { display: block; }
.linha-1 { font-size: min(13vw, 14svh, 7.5rem); color: var(--creme); }
.linha-2 { font-size: min(16.5vw, 23svh, 12.5rem); color: var(--amarelo); }
.slogan {
  margin: var(--e2) 0 var(--e3);
  font: 400 clamp(1.75rem, 1rem + 2.4vw, 3rem)/1.2 var(--titulo);
}
.botao { width: 100%; text-shadow: none; }
.apoio { margin: var(--e2) 0 0; font-size: var(--grande); }

@media (min-width: 700px) {
  .hero { align-items: center; }
  .midia::after {
    background: linear-gradient(in oklch to right, oklch(0.18 0.015 40 / 0.94) 25%, oklch(0.18 0.015 40 / 0.84) 70%, oklch(0.18 0.015 40 / 0.4)),
      linear-gradient(in oklch to top, var(--brasa), oklch(0.18 0.015 40 / 0) 20%);
  }
  .botao { width: auto; min-height: 5rem; padding-inline: var(--e5); font-size: 2rem; }
}
</style>
