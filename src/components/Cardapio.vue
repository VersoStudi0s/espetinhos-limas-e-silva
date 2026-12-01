<script setup lang="ts">
import { cliente } from '../data/cliente'
</script>

<template>
  <section class="secao" aria-labelledby="cardapio-titulo">
    <div class="container">
      <h2 id="cardapio-titulo" class="titulo-secao">Cardápio</h2>
      <ul>
        <li v-for="item in cliente.cardapio" :key="item.sabor" :class="{ tipografico: !item.foto }">
          <!-- CONFIRMAR: pedir foto de linguiça ao cliente -->
          <img v-if="item.foto" :src="item.foto" :alt="item.alt" width="800" height="1000" loading="lazy" />
          <span v-else class="brasa-css" aria-hidden="true"></span>
          <h3>{{ item.sabor }}</h3>
        </li>
      </ul>
      <p class="bebidas">Também temos <strong>{{ cliente.bebidas }}</strong></p>
    </div>
  </section>
</template>

<style scoped>
ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, max(9rem, 40%)), 1fr));
  gap: var(--e2);
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: flex-end;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: var(--raio);
  background: var(--vermelho-fundo);
  box-shadow: var(--sombra);
}
img, .brasa-css { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; }
img { object-fit: cover; filter: saturate(1.3) contrast(1.15) sepia(0.2) brightness(0.95); }
/* película na base, igual nos quatro cards */
li::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(in oklch to top, oklch(0.14 0.02 40 / 0.95), oklch(0.14 0.02 40 / 0.75) 24%, oklch(0.14 0.02 40 / 0) 55%);
}
/* brasas em CSS no lugar da foto que falta */
.brasa-css {
  background:
    radial-gradient(circle at 22% 68%, oklch(0.85 0.17 90 / 0.9) 0 1.5%, transparent 7%),
    radial-gradient(circle at 71% 56%, oklch(0.75 0.19 55 / 0.85) 0 2%, transparent 11%),
    radial-gradient(circle at 48% 82%, oklch(0.7 0.2 40 / 0.9) 0 4%, transparent 20%),
    radial-gradient(circle at 82% 22%, oklch(0.75 0.19 55 / 0.5) 0 0.8%, transparent 4%),
    radial-gradient(circle at 18% 26%, oklch(0.75 0.19 55 / 0.45) 0 0.6%, transparent 3%),
    radial-gradient(ellipse at 50% 110%, oklch(0.62 0.22 35), var(--vermelho) 40%, oklch(0.24 0.07 30) 90%);
}
h3 {
  width: 100%;
  margin: 0;
  padding: var(--e2);
  font-size: clamp(1.75rem, 1rem + 2vw, 2.75rem);
  line-height: 1.1;
  text-transform: uppercase;
}
.tipografico { align-items: center; text-align: center; }
.tipografico h3 { font-size: clamp(2rem, 1rem + 2.6vw, 3.5rem); text-shadow: 0 2px 12px oklch(0.08 0.02 40 / 0.8); }
.tipografico::after { display: none; }
.bebidas {
  max-width: none;
  margin: var(--e3) 0 0;
  padding: var(--e3);
  border-radius: var(--raio);
  background: var(--vermelho);
  box-shadow: var(--sombra);
  font: 400 var(--subtitulo)/1.3 var(--titulo);
  letter-spacing: 0.02em;
  text-align: center;
  text-transform: uppercase;
}
.bebidas strong { color: var(--creme); font-weight: 400; text-decoration: underline 3px var(--amarelo); text-underline-offset: 0.2em; }
@media (min-width: 900px) {
  ul { grid-template-columns: repeat(4, 1fr); gap: var(--e3); }
}
</style>
