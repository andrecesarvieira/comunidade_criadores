# Checklist de Cláusulas — Contrato de Licença de Imagem e Voz para Avatar Digital

> ⚠️ **Aviso:** Este documento é um **checklist educativo de pontos a negociar** antes de treinar ou licenciar um avatar digital (clone visual ou de voz). Ele **não substitui** a redação e revisão por um advogado especializado em Direito Digital / Propriedade Intelectual.

---

## 1. Identificação das Partes e do Ativo Biométrico

- [ ] **Titular da imagem/voz (Cedente / Licenciante):** Nome completo, CPF/CNPJ, endereço e contato.
- [ ] **Contratante (Licenciada):** Razão social, CNPJ, representante legal.
- [ ] **Descrição exata do material coletado:**
  - Quantidade de fotos / minutos de vídeo bruto gravados.
  - Minutos de áudio bruto gravados para clonagem vocal.
  - Especificação clara de que o material constitui **dado pessoal biométrico sensível (LGPD)**.

---

## 2. Autorização Específica para Síntese com IA

- [ ] Cláusula expressa distinguindo **cessão de vídeo gravado** de **autorização para treinamento de modelo generativo** (LoRA facial, avatar digital, clone de voz TTS).
- [ ] Definição clara sobre se a contratante pode gerar **falas novas nunca gravadas pelo titular** (e sob quais limites editoriais).
- [ ] Proibição expressa de **sublicenciar, vender ou compartilhar** o dataset bruto ou os pesos do modelo (`.safetensors`, voice ID) com terceiros sem autorização por escrito.

---

## 3. Escopo de Uso, Território e Mídia

- [ ] **Canais autorizados:** (ex.: YouTube institucional, aulas gravadas, site oficial).
- [ ] **Tráfego pago / Anúncios (Meta Ads, Google Ads, TikTok Ads):** autorizado explicitamente ou excluído? *(Se autorizado, normalmente exige cachê ou renovação específica).*
- [ ] **Exclusividade:** o titular continua livre para trabalhar com outras marcas e usar sua própria imagem/voz? *(Evite exclusividade total sem compensação proporcional).*
- [ ] **Território:** Brasil / Mundial.

---

## 4. Prazo, Remuneração e Renovação

- [ ] **Prazo determinado de licença:** `[ex.: 12 meses a contar da assinatura]`.
- [ ] **Modelo de remuneração:** valor fixo pela gravação-base + taxa mensal/anual de uso do avatar ou pagamento por volume de vídeos/campanhas.
- [ ] **Condição de renovação:** exige novo acordo escrito ou reajuste pré-definido (nunca renovação tácita vitalícia sem pagamento).

---

## 5. Lista Negra de Usos Proibidos (Proteção de Reputação)

O avatar e a voz clonada **NÃO** poderão ser utilizados, em nenhuma hipótese, para:
- [ ] Propaganda político-partidária, eleitoral ou manifestação ideológica.
- [ ] Conteúdo adulto, sexual, violento, discriminatório ou difamatório.
- [ ] Promoção de apostas/jogos de azar, pirâmides financeiras, promessas médicas sem respaldo ou produtos ilegais.
- [ ] Endosso pessoal falso (*"eu testei e garanto"*) de produto ou serviço que o titular nunca utilizou.

---

## 6. Revisão Editorial, Transparência e Rotulagem

- [ ] **Aprovação prévia:** definição de prazo (ex.: 48h) para o titular aprovar roteiros ou vetar falas sensíveis.
- [ ] **Rotulagem obrigatória:** compromisso da contratante em cumprir as políticas de rotulagem de conteúdo sintético/alterado do YouTube, TikTok, Instagram e regras do Código de Defesa do Consumidor (CDC).

---

## 7. Segurança da Informação e Encerramento do Contrato

- [ ] **Armazenamento seguro:** compromisso de manter datasets e pesos do modelo em ambiente privado com controle de acesso e 2FA (proibido upload em repositórios públicos).
- [ ] **Encerramento e destruição (Offboarding):** ao término do prazo ou rescisão, obrigação de **apagar permanentemente** o modelo treinado, o voice ID em plataformas SaaS e os arquivos brutos biométricos em até `[ex.: 10 dias úteis]`, emitindo termo formal de exclusão.
- [ ] **Vídeos já publicados:** definir claramente se vídeos orgânicos antigos podem permanecer no ar como arquivo histórico ou se devem ser removidos após o término do prazo (em anúncios pagos, a desativação imediata deve ser obrigatória).
