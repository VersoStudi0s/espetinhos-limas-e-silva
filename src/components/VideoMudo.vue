<script setup lang="ts">
// Pôster sempre presente; o vídeo só é criado quando entra na tela
// e nunca com "reduzir movimento" ativo.
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

defineProps<{
  fontes: { src: string; type: string }[]
  poster: string
  alt: string
  largura: number
  altura: number
  prioridade?: boolean
  // completa o nome do botão: "Pausar vídeo do topo"
  nome: string
}>()

const raiz = ref<HTMLElement>()
const video = ref<HTMLVideoElement>()
const mostrar = ref(false)
// o botão existe desde o início, para entrar na ordem do Tab antes de o vídeo carregar
const permitido = ref(false)
const tocando = ref(false)
let observador: IntersectionObserver | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  permitido.value = true
  observador = new IntersectionObserver(async ([entrada]) => {
    if (!entrada?.isIntersecting) return
    observador?.disconnect()
    mostrar.value = true
    await nextTick()
    // o atributo muted do template nem sempre chega à propriedade
    if (video.value) video.value.muted = true
    video.value?.play().catch(() => {})
  })
  observador.observe(raiz.value!)
})
onBeforeUnmount(() => observador?.disconnect())

function alternar() {
  if (video.value?.paused) video.value.play()
  else video.value?.pause()
}
</script>

<template>
  <div ref="raiz" class="video-mudo">
    <img :src="poster" :alt="alt" :width="largura" :height="altura" :loading="prioridade ? 'eager' : 'lazy'" :fetchpriority="prioridade ? 'high' : 'auto'" />
    <video v-if="mostrar" ref="video" muted autoplay loop playsinline :poster="poster" aria-hidden="true" @play="tocando = true" @pause="tocando = false">
        <source v-for="f in fontes" :key="f.src" :src="f.src" :type="f.type" />
    </video>
    <button v-if="permitido" type="button" class="pausa" :aria-label="(tocando || !mostrar ? 'Pausar vídeo ' : 'Tocar vídeo ') + nome" @click="alternar">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path v-if="tocando || !mostrar" fill="currentColor" d="M7 5h4v14H7zM13 5h4v14h-4z" />
          <path v-else fill="currentColor" d="M8 5v14l11-7z" />
        </svg>
    </button>
  </div>
</template>

<style scoped>
.video-mudo { position: relative; width: 100%; height: 100%; }
img, video { width: 100%; height: 100%; object-fit: cover; }
video { position: absolute; inset: 0; }
.pausa {
  position: absolute;
  top: var(--e4);
  right: var(--e4);
  z-index: 1;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--linha);
  border-radius: 50%;
  background: oklch(0.18 0.015 40 / 0.8);
  box-shadow: var(--sombra);
  color: var(--creme);
  cursor: pointer;
  transition: background-color 120ms, transform 120ms;
}
.pausa:hover { background: var(--brasa); }
.pausa:active { transform: scale(0.94); }
@media (prefers-reduced-motion: reduce) {
  .pausa:active { transform: none; }
}
</style>
