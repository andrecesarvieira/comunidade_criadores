// Exemplo mínimo oficial — Gemini API (Node 22+, sem dependências externas)
// Configure antes: export GEMINI_API_KEY="sua-chave-do-ai-studio"
// Execute: node exemplo-gemini-api.mjs

const apiKey = process.env.GEMINI_API_KEY
if (!apiKey) {
  console.error('Defina a variável GEMINI_API_KEY antes de executar.')
  process.exit(1)
}

const model = 'gemini-3.8-flash' // Ou 'gemini-4-hydrogen' conforme disponibilidade da sua conta
const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

const body = {
  systemInstruction: {
    parts: [
      {
        text: 'Você é um assistente prático em português do Brasil. Responda com frases curtas e passos concretos.'
      }
    ]
  },
  contents: [
    {
      role: 'user',
      parts: [
        {
          text: 'Crie um esboço de 4 cenas (4s a 6s cada) para apresentar o Google Flow para iniciantes.'
        }
      ]
    }
  ],
  generationConfig: {
    temperature: 0.4
  }
}

const res = await fetch(endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
})

if (!res.ok) {
  console.error('Erro na Gemini API:', res.status, await res.text())
  process.exit(1)
}

const json = await res.json()
console.log(json.candidates?.[0]?.content?.parts?.[0]?.text || JSON.stringify(json, null, 2))
