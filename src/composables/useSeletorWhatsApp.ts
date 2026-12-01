import { ref } from 'vue'

// Estado único: qualquer botão do site abre o mesmo seletor.
const aberto = ref(false)

export function useSeletorWhatsApp() {
  return {
    aberto,
    abrir: () => { aberto.value = true },
    fechar: () => { aberto.value = false },
  }
}
