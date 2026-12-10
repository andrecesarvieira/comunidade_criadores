// Exemplo mínimo — Narração por IA via Gemini API (TTS)
// Configure antes: export GEMINI_API_KEY="sua-chave-do-ai-studio"
// Execute: node exemplo-gemini-tts.mjs

import { writeFileSync } from 'node:fs'

const apiKey = process.env.GEMINI_API_KEY
if (!apiKey) {
  console.error('Defina a variável GEMINI_API_KEY antes de executar.')
  process.exit(1)
}

// Confira o identificador vigente do modelo TTS em https://ai.google.dev/gemini-api/docs/speech-generation
const model = 'gemini-2.5-flash-preview-tts'
const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

const body = {
  contents: [
    {
      parts: [
        {
          text:
            'Leia em português do Brasil com tom calmo, natural e didático: ' +
            'Bem-vindo à Comunidade IA Google. Hoje você vai aprender a combinar Gemini, NotebookLM e Google Flow no seu fluxo criativo.'
        }
      ]
    }
  ],
  generationConfig: {
    responseModalities: ['AUDIO'],
    speechConfig: {
      voiceConfig: {
        prebuiltVoiceConfig: { voiceName: 'Kore' }
      }
    }
  }
}

const res = await fetch(endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
})

if (!res.ok) {
  console.error('Erro na Gemini TTS API:', res.status, await res.text())
  process.exit(1)
}

const json = await res.json()
const audioB64 = json.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data
if (!audioB64) {
  console.error('Resposta sem áudio:', JSON.stringify(json, null, 2))
  process.exit(1)
}

writeFileSync('narracao-gemini.pcm', Buffer.from(audioB64, 'base64'))
console.log('Áudio salvo em narracao-gemini.pcm (PCM 24kHz mono — converta para WAV/MP3 conforme a documentação oficial).')
