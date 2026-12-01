<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { cliente } from '../data/cliente'
import { useSeletorWhatsApp } from '../composables/useSeletorWhatsApp'

const { aberto, abrir, fechar } = useSeletorWhatsApp()
// <dialog> nativo: prende o foco, fecha com Esc e devolve o foco ao botão.
const dialogo = ref<HTMLDialogElement>()

watch(aberto, (valor) => {
  if (valor) dialogo.value?.showModal()
  else dialogo.value?.close()
})

// Aparece depois do topo, some quando já há botão de WhatsApp na tela
// e também quando ficaria por cima de algum texto ou botão.
const visivel = ref(false)
const botao = ref<HTMLButtonElement>()

function cobreConteudo() {
  const b = botao.value!.getBoundingClientRect()
  const cruza = (r: DOMRect) => r.left < b.right + 4 && r.right > b.left - 4 && r.top < b.bottom + 4 && r.bottom > b.top - 4
  const trecho = document.createRange()
  const textos = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT)
  while (textos.nextNode()) {
    if (!textos.currentNode.textContent?.trim()) continue
    trecho.selectNodeContents(textos.currentNode)
    if ([...trecho.getClientRects()].some((r) => r.width > 2 && cruza(r))) return true
  }
  return [...document.querySelectorAll('main button, main a')].some((e) => cruza(e.getBoundingClientRect()))
}
function conferir() {
  const topo = document.querySelector('[data-hero]')
  const passouTopo = !!topo && topo.getBoundingClientRect().bottom <= 80
  const temBotaoNaTela = [...document.querySelectorAll('[data-esconde-flutuante]')].some((e) => {
    const r = e.getBoundingClientRect()
    return r.top < window.innerHeight && r.bottom > 0
  })
  visivel.value = passouTopo && !temBotaoNaTela && !cobreConteudo()
}
onMounted(() => {
  window.addEventListener('scroll', conferir, { passive: true })
  window.addEventListener('resize', conferir)
  conferir()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', conferir)
  window.removeEventListener('resize', conferir)
})
</script>

<template>
  <button ref="botao" type="button" class="flutuante" :class="{ visivel }" aria-haspopup="dialog" @click="abrir">
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
      <path fill="currentColor" d="M9.2 7.6c.3 0 .5 0 .7.5l.8 1.9c.1.2 0 .4-.1.5l-.5.7c.6 1.2 1.6 2.1 2.9 2.7l.6-.7c.2-.2.3-.2.5-.1l1.8.9c.2.1.3.2.3.4 0 .9-.8 1.7-1.7 1.8-1.1.2-3.1-.4-4.7-1.9-1.6-1.5-2.3-3.2-2.2-4.3.1-1.2.9-2.4 1.6-2.4Z" />
    </svg>
    <span class="rotulo">Chamar no WhatsApp</span>
  </button>

  <dialog ref="dialogo" aria-labelledby="seletor-titulo" @close="fechar" @click.self="fechar">
    <div class="caixa">
      <h2 id="seletor-titulo">Chame no WhatsApp</h2>
      <p>Escolha um dos dois números:</p>
      <a v-for="w in cliente.whatsapps" :key="w.link" class="botao" :href="w.link" target="_blank" rel="noopener noreferrer" @click="fechar">
        {{ w.numero }}
      </a>
      <button type="button" class="cancelar" @click="fechar">Fechar</button>
    </div>
  </dialog>
</template>

<style scoped>
/* compacto (só o ícone) para ocupar o mínimo de tela */
.flutuante {
  position: fixed;
  right: 0.5rem;
  bottom: calc(0.5rem + env(safe-area-inset-bottom));
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--e1);
  min-width: 3rem;
  height: 3rem;
  padding: 0;
  border: 1px solid oklch(0.2 0.03 40 / 0.25);
  border-radius: 99px;
  background: var(--amarelo);
  box-shadow: var(--sombra-alta);
  color: var(--tinta);
  font: 700 1rem var(--texto);
  cursor: pointer;
  visibility: hidden;
  opacity: 0;
  transition: transform 120ms, background-color 120ms, opacity 160ms, visibility 160ms;
}
.flutuante.visivel { visibility: visible; opacity: 1; }
.flutuante:hover { background: var(--amarelo-claro); transform: translateY(-2px); }
.flutuante:active { transform: translateY(1px) scale(0.96); }
.rotulo { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
/* o texto só aparece quando a margem lateral comporta o botão inteiro */
@media (min-width: 1760px) {
  .flutuante { right: 1rem; bottom: 1rem; padding-inline: var(--e2); }
  .rotulo { position: static; width: auto; height: auto; clip-path: none; }
}
dialog {
  width: min(24rem, calc(100vw - 2rem));
  padding: 0;
  border: 1px solid var(--linha);
  border-radius: var(--raio);
  background: var(--brasa);
  box-shadow: var(--sombra-alta);
  color: var(--creme);
}
dialog::backdrop { background: oklch(0.08 0.02 40 / 0.8); }
/* respiro de 8px: botões internos usam raio externo - 8px */
.caixa { display: grid; gap: var(--e1); padding: var(--e1); text-align: center; }
h2 { margin: var(--e2) 0 0; font-size: var(--subtitulo); text-transform: uppercase; }
p { margin: 0 auto var(--e1); }
.cancelar {
  min-height: 3rem;
  border: 1px solid var(--linha);
  border-radius: calc(var(--raio) - var(--e1));
  background: transparent;
  color: var(--creme);
  font: 600 1rem var(--texto);
  cursor: pointer;
}
.cancelar:hover { background: oklch(0.95 0.025 80 / 0.1); }
@media (prefers-reduced-motion: reduce) {
  .flutuante:hover, .flutuante:active { transform: none; }
}
</style>
