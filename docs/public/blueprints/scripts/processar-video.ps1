# IA para Criadores — Pipeline local gratuito para Windows PowerShell
# Trata áudio (-14 LUFS) + gera vídeo com áudio limpo + legendas .srt em Português
# Requisitos: winget install Gyan.FFmpeg  e  pip install openai-whisper
# Uso: .\processar-video.ps1 "meu-video.mp4"

param(
    [Parameter(Mandatory = $true)]
    [string]$InputFile
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $InputFile)) {
    Write-Error "Arquivo não encontrado: $InputFile"
    exit 1
}

$item = Get-Item $InputFile
$base = Join-Path $item.DirectoryName $item.BaseName
$cleanAudio = "${base}_audio_limpo.wav"
$treatedVideo = "${base}_tratado.mp4"

Write-Host "1/3 Extraindo e tratando áudio (passa-alta 80Hz + ruído + compressor + -14 LUFS)..."
& ffmpeg -y -i $InputFile `
  -vn `
  -af "highpass=f=80,afftdn=nf=-25,acompressor=threshold=-18dB:ratio=3:attack=20:release=250,loudnorm=I=-14:TP=-1.5:LRA=11" `
  -ar 48000 -ac 1 `
  $cleanAudio

Write-Host "2/3 Gerando versão do vídeo com áudio tratado..."
& ffmpeg -y -i $InputFile -i $cleanAudio `
  -c:v copy -map 0:v:0 -map 1:a:0 -c:a aac -b:a 192k `
  $treatedVideo

Write-Host "3/3 Gerando legendas .srt em Português com Whisper..."
if (Get-Command whisper -ErrorAction SilentlyContinue) {
    & whisper $cleanAudio `
      --language pt `
      --model small `
      --output_format srt `
      --output_dir $item.DirectoryName
    Write-Host "Concluído! Arquivos gerados: $treatedVideo e legenda .srt."
} else {
    Write-Host "Vídeo tratado pronto: $treatedVideo"
    Write-Warning "Comando 'whisper' não encontrado. Instale com: pip install openai-whisper"
}
