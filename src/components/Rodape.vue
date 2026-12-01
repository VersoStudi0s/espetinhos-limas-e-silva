<script setup lang="ts">
import { cliente } from '../data/cliente'
</script>

<template>
  <footer data-esconde-flutuante>
    <div class="container">
      <p class="nome">{{ cliente.nome }}</p>
      <p class="cidade">{{ cliente.cidade }}</p>
      <ul>
        <li v-for="w in cliente.whatsapps" :key="w.link">
          <a class="botao" :href="w.link" target="_blank" rel="noopener noreferrer">WhatsApp {{ w.numero }}</a>
        </li>
        <li>
          <a class="botao botao-contorno" :href="cliente.instagram" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <path d="M17.3 6.7h.01" stroke-linecap="round" />
            </svg>
            Instagram
          </a>
        </li>
      </ul>
    </div>
  </footer>
</template>

<style scoped>
footer { padding-block: var(--e5); border-top: 1px solid var(--linha); }
.nome { max-width: none; margin: 0; font: 400 var(--titulo-secao)/1.05 var(--titulo); text-transform: uppercase; }
.cidade { margin: var(--e2) 0 var(--e4); font-size: var(--subtitulo); }
ul { display: grid; gap: var(--e2); margin: 0; padding: 0; list-style: none; }
.botao { width: 100%; padding-inline: var(--e3); }
/* nas telas largas o rodapé entra nos 30% de vermelho */
@media (min-width: 1100px) {
  footer { border-top: 0; background: var(--vermelho-fundo); }
}
@media (min-width: 900px) {
  ul { display: flex; flex-wrap: wrap; }
}
</style>
