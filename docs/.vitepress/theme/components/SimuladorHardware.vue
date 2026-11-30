<script setup lang="ts">
import { ref } from 'vue'

const profiles = [
  {
    id: 'cpu',
    label: 'Só CPU (Sem GPU)',
    ollama: 'Modelos leves 3B–7B (lento, ~3–8 tok/s). Ideal usar cotas gratuitas na nuvem.',
    imagem: 'Não recomendado localmente. Use Photopea + geradores gratuitos na nuvem.',
    video: 'Inviável localmente. Use DaVinci Resolve com Proxies + bancos gratuitos (Pexels).',
    audio: '✅ Roda muito bem! Faster-Whisper (small), Audacity, FFmpeg e auto-editor.',
    dica: 'Use serviços na nuvem pelo navegador para texto e imagem, e editores comuns no computador. Não compre placa de vídeo antes de validar seu canal.'
  },
  {
    id: '8gb',
    label: 'GPU 8 GB VRAM',
    ollama: '✅ Modelos 7B–9B (qwen2.5:7b, llama3.1:8b) em ótima velocidade.',
    imagem: '⚠️ Roda SDXL bem e Flux quantizado (GGUF Q4 + --lowvram) com paciência.',
    video: 'Muito limitado (use GPU alugada por hora se precisar testar vídeo IA).',
    audio: '✅ Roda tudo com folga (Whisper medium/large, Kokoro TTS, Audacity OpenVINO).',
    dica: 'Ótima máquina para texto local, áudio, legendas e edição de vídeo no DaVinci Resolve.'
  },
  {
    id: '12gb',
    label: 'GPU 12 GB VRAM (ex: RTX 3060)',
    ollama: '✅ Modelos 8B–14B rápidos (qwen2.5:14b cabe bem em Q4_K_M).',
    imagem: '✅ Flux FP8 + ControlNet + IP-Adapter confortavelmente no ComfyUI!',
    video: '⚠️ Clipes curtos em modelos leves (ex: LTX quantizado).',
    audio: '✅ Tudo em alta velocidade (Whisper large-v3, F5-TTS, Kokoro).',
    dica: 'Melhor custo-benefício de entrada no Brasil para rodar IA local de imagem, texto e áudio sem mensalidade.'
  },
  {
    id: '16gb',
    label: 'GPU 16 GB VRAM (ex: RTX 4060 Ti 16G)',
    ollama: '✅ Modelos 14B–22B com janela de contexto confortável.',
    imagem: '✅ Flux rápido + treino de LoRA de personagem viável localmente.',
    video: '✅ Modelos abertos (Wan / LTX quantizados) já funcionam bem para B-roll curto.',
    audio: '✅ Tudo instantâneo.',
    dica: 'Ponto doce para criadores que produzem toda semana com ComfyUI + Ollama + DaVinci.'
  },
  {
    id: '24gb',
    label: 'GPU 24 GB+ VRAM (RTX 3090 / 4090)',
    ollama: '✅ Modelos 27B–32B excelentes em PT-BR (qwen2.5:32b).',
    imagem: '✅ Velocidade máxima, múltiplos LoRAs, ControlNet e Upscaling 4x.',
    video: '✅ Wan, LTX e pipelines de Lip-Sync (LivePortrait / EchoMimic) confortáveis.',
    audio: '✅ Tudo instantâneo.',
    dica: 'Não precisa comprar para testar: você aluga uma RTX 4090 por ~US$ 0,40/h no RunPod ou Vast.ai.'
  },
  {
    id: 'mac',
    label: 'Mac Apple Silicon (16–32 GB)',
    ollama: '✅ Excelente! Memória unificada permite rodar modelos 14B–32B muito bem.',
    imagem: '⚠️ Roda Flux/ComfyUI via MPS, mas bem mais lento que NVIDIA CUDA.',
    video: 'Lento para geração local; excelente para editar no DaVinci Resolve.',
    audio: '✅ Whisper e tratamento de áudio muito rápidos e silenciosos.',
    dica: 'Imbatível para edição silenciosa + Ollama local; para imagem/vídeo pesado no ComfyUI, combine com GPU por hora.'
  }
]

const selected = ref(profiles[2])
</script>

<template>
  <div class="hw-box">
    <div class="hw-title"><strong>Simulador Rápido: O que roda no seu computador?</strong></div>
    <div class="hw-tabs">
      <button
        v-for="p in profiles"
        :key="p.id"
        type="button"
        class="hw-btn"
        :class="{ active: selected.id === p.id }"
        :aria-pressed="selected.id === p.id"
        @click="selected = p"
      >
        <span v-if="selected.id === p.id" aria-hidden="true">✓ </span>{{ p.label }}
      </button>
    </div>

    <div class="hw-grid">
      <div class="hw-item"><span>Texto (Ollama)</span><p>{{ selected.ollama }}</p></div>
      <div class="hw-item"><span>Imagem (ComfyUI)</span><p>{{ selected.imagem }}</p></div>
      <div class="hw-item"><span>Vídeo Local</span><p>{{ selected.video }}</p></div>
      <div class="hw-item"><span>Áudio e Whisper</span><p>{{ selected.audio }}</p></div>
    </div>

    <div class="hw-tip">💡 <strong>Recomendação:</strong> {{ selected.dica }}</div>
  </div>
</template>

<style scoped>
.hw-box {
  margin: 1.5rem 0;
  padding: 1.25rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
}

.hw-title {
  margin-bottom: 0.75rem;
}

.hw-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1rem;
}

.hw-btn {
  min-height: 44px;
  padding: 0.4rem 0.78rem;
  font-size: 0.84rem;
  font-weight: 600;
  border-radius: 8px;
  border: 1.5px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
}

.hw-btn.active {
  background: var(--ipc-solid-bg);
  border-color: var(--ipc-solid-border);
  color: var(--ipc-solid-text);
  font-weight: 700;
}

.hw-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}

.hw-item {
  padding: 0.85rem;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
}

.hw-item span {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.3rem;
}

.hw-item p {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.45;
}

.hw-tip {
  font-size: 0.88rem;
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border-left: 3px solid var(--vp-c-brand-1);
}
</style>
