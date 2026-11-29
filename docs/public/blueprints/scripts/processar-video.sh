#!/usr/bin/env bash
# IA para Criadores — Pipeline local gratuito de Áudio (-14 LUFS) + Transcrição (.srt)
# Requisitos: ffmpeg e faster-whisper (ou whisper)
# Uso: ./processar-video.sh meu-video.mp4

set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Uso: $0 <arquivo-de-video-ou-audio>"
  exit 1
fi

INPUT="$1"
BASE="${INPUT%.*}"

echo "1/3 Extraindo e tratando áudio (filtro passa-alta 80Hz + compressão + -14 LUFS)..."
ffmpeg -y -i "$INPUT" \
  -vn \
  -af "highpass=f=80,afftdn=nf=-25,acompressor=threshold=-18dB:ratio=3:attack=20:release=250,loudnorm=I=-14:TP=-1.5:LRA=11" \
  -ar 48000 -ac 1 \
  "${BASE}_audio_limpo.wav"

echo "2/3 Gerando versão de vídeo com áudio tratado..."
ffmpeg -y -i "$INPUT" -i "${BASE}_audio_limpo.wav" \
  -c:v copy -map 0:v:0 -map 1:a:0 -c:a aac -b:a 192k \
  "${BASE}_tratado.mp4"

echo "3/3 Gerando legendas .srt em Português com Whisper..."
if command -v whisper >/dev/null 2>&1; then
  whisper "${BASE}_audio_limpo.wav" \
    --language pt \
    --model medium \
    --output_format srt \
    --output_dir "$(dirname "$INPUT")"
  echo "Concluído! Arquivos gerados: ${BASE}_tratado.mp4 e legenda .srt."
else
  echo "Áudio e vídeo prontos (${BASE}_tratado.mp4)."
  echo "Aviso: 'whisper' não encontrado no PATH. Instale com: pip install openai-whisper"
fi
