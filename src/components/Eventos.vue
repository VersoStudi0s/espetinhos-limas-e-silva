<script setup lang="ts">
import { cliente } from '../data/cliente'
import { useSeletorWhatsApp } from '../composables/useSeletorWhatsApp'

const { abrir } = useSeletorWhatsApp()
</script>

<template>
  <section class="faixa secao" aria-labelledby="eventos-titulo">
    <div class="container colunas">
      <div>
        <h2 id="eventos-titulo" class="titulo-secao">Eventos e festas</h2>
        <!-- CONFIRMAR COM CLIENTE: como funciona o atendimento em eventos -->
        <p>{{ cliente.eventos.texto }}</p>
        <button type="button" class="botao" aria-haspopup="dialog" data-esconde-flutuante @click="abrir">Pedir orçamento</button>
      </div>
      <!-- CONFIRMAR COM CLIENTE: tipos de evento atendidos -->
      <ul aria-label="O que atendemos">
        <li v-for="item in cliente.eventos.atendemos" :key="item">{{ item }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.faixa { background: linear-gradient(in oklch to bottom, var(--vermelho) 60%, var(--vermelho-fundo)); }
.colunas { display: grid; gap: var(--e4); align-items: center; }
p { margin: 0 0 var(--e4); font-size: 1.25rem; }
.botao { width: 100%; }
ul { margin: 0; padding: 0; list-style: none; }
li {
  padding: var(--e3) 0;
  border-top: 1px solid var(--linha);
  font: 400 clamp(1.75rem, 1rem + 2.2vw, 3rem)/1.2 var(--titulo);
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
li:last-child { border-bottom: 1px solid var(--linha); }
@media (min-width: 700px) {
  .colunas { grid-template-columns: 1.2fr 0.8fr; }
  .botao { width: auto; }
}
</style>
