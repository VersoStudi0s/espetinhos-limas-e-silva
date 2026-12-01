<script setup lang="ts">
import { cliente } from '../data/cliente'
</script>

<template>
  <section class="secao" aria-labelledby="como-titulo" data-esconde-flutuante>
    <div class="container">
      <h2 id="como-titulo" class="titulo-secao">Como encomendar</h2>
      <!-- CONFIRMAR COM CLIENTE: retirada, entrega ou atendimento no local -->
      <ol>
        <li v-for="(passo, i) in cliente.passos" :key="passo.titulo">
          <span class="numero" aria-hidden="true">{{ i + 1 }}</span>
          <div>
            <h3>{{ passo.titulo }}</h3>
            <p>{{ passo.texto }}</p>
          </div>
        </li>
      </ol>
      <div class="botoes">
        <a v-for="w in cliente.whatsapps" :key="w.link" class="botao" :href="w.link" target="_blank" rel="noopener noreferrer">
          WhatsApp {{ w.numero }}
        </a>
      </div>
      <ul class="avisos">
        <li>{{ cliente.funcionamento }}</li>
        <li>Aceitamos {{ cliente.pagamentos }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
ol, ul { margin: 0; padding: 0; list-style: none; }
ol { display: grid; gap: var(--e3); }
ol li { display: flex; gap: var(--e3); align-items: flex-start; padding-top: var(--e3); border-top: 1px solid var(--linha); }
.numero { flex: none; min-width: 3rem; color: var(--amarelo); font: 400 clamp(4rem, 2rem + 6vw, 8rem)/1 var(--titulo); }
h3 { margin: 0 0 var(--e1); font-size: var(--subtitulo); line-height: 1.25; text-transform: uppercase; }
ol p { margin: 0; }
.botoes { display: grid; gap: var(--e2); margin-top: var(--e4); }
.botao { min-height: 5rem; padding-inline: var(--e2); }
.avisos { display: grid; gap: var(--e2); margin-top: var(--e3); }
.avisos li {
  display: grid;
  place-items: center;
  padding: var(--e3);
  border-radius: var(--raio);
  background: var(--vermelho);
  box-shadow: var(--sombra);
  font: 400 var(--subtitulo)/1.3 var(--titulo);
  text-align: center;
  text-transform: uppercase;
}
@media (min-width: 900px) {
  ol { grid-template-columns: repeat(3, 1fr); gap: var(--e4); }
  ol li { flex-direction: column; gap: var(--e2); }
  .botoes, .avisos { grid-template-columns: 1fr 1fr; gap: var(--e3); }
}
</style>
